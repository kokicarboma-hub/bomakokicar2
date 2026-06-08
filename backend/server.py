from fastapi import FastAPI, APIRouter, HTTPException, Depends, BackgroundTasks, status
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from datetime import datetime
import uuid

# Load environment variables BEFORE importing modules that depend on them
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

from models import (
    UserRegister, UserLogin, UserPublic, AuthResponse,
    Product, OrderCreate, Order, StatusUpdate
)
from auth_utils import (
    hash_password, verify_password, create_token,
    get_current_user, get_current_user_optional, get_admin_user,
    is_admin_email,
)
from email_service import send_order_email

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Boma Kokičar API")
api_router = APIRouter(prefix="/api")

logger = logging.getLogger(__name__)

# ---- Seed default products ----
DEFAULT_PRODUCTS = [
    {
        "id": "p1",
        "name": "Domaća Salata",
        "description": "Sveža domaća salata vrhunskog kvaliteta.",
        "price": 30,
        "unit": "kg",
        "image": "https://images.unsplash.com/photo-1640958904159-51ae08bd3412?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
    },
    {
        "id": "p2",
        "name": "Sočni Paradajz",
        "description": "Mekan, sočan i potpuno prirodno uzgajan.",
        "price": 80,
        "unit": "kg",
        "image": "https://images.unsplash.com/photo-1524593166156-312f362cada0?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
    },
    {
        "id": "p3",
        "name": "Hrskava Paprika",
        "description": "Čvrsta, slatka i idealna za sve salate.",
        "price": 100,
        "unit": "kg",
        "image": "https://images.unsplash.com/photo-1601648764658-cf37e8c89b70?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
    },
    {
        "id": "p4",
        "name": "Mirisni Peršun",
        "description": "Sveže ubran peršun bogat vitaminima.",
        "price": 50,
        "unit": "vezica",
        "image": "https://images.unsplash.com/photo-1633640737481-2e9aabd87033?crop=entropy&cs=srgb&fm=jpg&w=600&q=80",
    },
]


@app.on_event("startup")
async def startup_event():
    count = await db.products.count_documents({})
    if count == 0:
        await db.products.insert_many(DEFAULT_PRODUCTS)
        logger.info("Seeded default products")
    # Indexes
    await db.users.create_index("email", unique=True)
    await db.orders.create_index("created_at")


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()


def _user_public(doc) -> UserPublic:
    return UserPublic(
        id=doc["id"],
        name=doc["name"],
        email=doc["email"],
        is_admin=bool(doc.get("is_admin", False)) or is_admin_email(doc["email"]),
    )


# ---- Health ----
@api_router.get("/")
async def root():
    return {"message": "Boma Kokičar API", "status": "ok"}


# ---- Auth ----
@api_router.post("/auth/register", response_model=AuthResponse)
async def register(payload: UserRegister):
    email = payload.email.lower()
    existing = await db.users.find_one({"email": email})
    if existing:
        raise HTTPException(status.HTTP_400_BAD_REQUEST, "Email je već registrovan.")
    user_id = str(uuid.uuid4())
    doc = {
        "id": user_id,
        "name": payload.name.strip(),
        "email": email,
        "password_hash": hash_password(payload.password),
        "is_admin": is_admin_email(email),
        "created_at": datetime.utcnow(),
    }
    await db.users.insert_one(doc)
    token = create_token(user_id, email)
    return AuthResponse(token=token, user=_user_public(doc))


@api_router.post("/auth/login", response_model=AuthResponse)
async def login(payload: UserLogin):
    email = payload.email.lower()
    doc = await db.users.find_one({"email": email})
    if not doc or not verify_password(payload.password, doc["password_hash"]):
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Pogrešan email ili lozinka.")
    token = create_token(doc["id"], email)
    return AuthResponse(token=token, user=_user_public(doc))


@api_router.get("/auth/me", response_model=UserPublic)
async def me(payload=Depends(get_current_user)):
    doc = await db.users.find_one({"id": payload["sub"]})
    if not doc:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "User not found")
    return _user_public(doc)


# ---- Products ----
@api_router.get("/products")
async def get_products():
    products = await db.products.find({}, {"_id": 0}).to_list(100)
    return products


# ---- Orders ----
@api_router.post("/orders")
async def create_order(
    payload: OrderCreate,
    background_tasks: BackgroundTasks,
    auth=Depends(get_current_user_optional),
):
    order = Order(
        user_id=auth["sub"] if auth else None,
        customer=payload.customer,
        items=payload.items,
        total=payload.total,
        payment=payload.payment,
    )
    doc = order.model_dump()
    await db.orders.insert_one(doc)
    # Send email in background — response is immediate
    email_doc = {**doc, "created_at": doc["created_at"].isoformat()}
    background_tasks.add_task(send_order_email, email_doc)
    return {"id": order.id, "status": order.status, "created_at": order.created_at}


@api_router.get("/orders/mine")
async def my_orders(auth=Depends(get_current_user)):
    docs = await db.orders.find(
        {"user_id": auth["sub"]}, {"_id": 0}
    ).sort("created_at", -1).to_list(200)
    return docs


# ---- Admin ----
@api_router.get("/admin/orders")
async def admin_list_orders(admin=Depends(get_admin_user)):
    docs = await db.orders.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return docs


@api_router.patch("/admin/orders/{order_id}/status")
async def admin_update_status(
    order_id: str,
    payload: StatusUpdate,
    admin=Depends(get_admin_user),
):
    await db.orders.update_one(
        {"id": order_id},
        {"$set": {"status": payload.status}},
    )
    updated = await db.orders.find_one({"id": order_id}, {"_id": 0})
    if not updated:
        raise HTTPException(status.HTTP_404_NOT_FOUND, "Order not found")
    return updated


@api_router.get("/admin/stats")
async def admin_stats(admin=Depends(get_admin_user)):
    total = await db.orders.count_documents({})
    by_status = {}
    for s in ["nova", "potvrdjena", "isporucena", "otkazana"]:
        by_status[s] = await db.orders.count_documents({"status": s})
    pipeline = [{"$group": {"_id": None, "sum": {"$sum": "$total"}}}]
    sum_doc = await db.orders.aggregate(pipeline).to_list(1)
    total_revenue = sum_doc[0]["sum"] if sum_doc else 0
    return {"total_orders": total, "by_status": by_status, "total_revenue": total_revenue}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
