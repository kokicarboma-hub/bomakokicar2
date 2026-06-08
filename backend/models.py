from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional, Literal
from datetime import datetime
import uuid


class UserBase(BaseModel):
    name: str
    email: EmailStr


class UserRegister(UserBase):
    password: str = Field(min_length=6)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserPublic(UserBase):
    id: str
    is_admin: bool = False


class AuthResponse(BaseModel):
    token: str
    user: UserPublic


class Product(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    description: str
    price: int
    unit: str
    image: str


class OrderItem(BaseModel):
    id: str
    name: str
    price: int
    unit: str
    quantity: int


class Customer(BaseModel):
    name: str
    email: Optional[str] = ""
    phone: str
    address: str
    city: str
    note: Optional[str] = ""


OrderStatus = Literal["nova", "potvrdjena", "isporucena", "otkazana"]


class OrderCreate(BaseModel):
    customer: Customer
    items: List[OrderItem]
    total: int
    payment: Literal["gotovina", "kartica", "uplatnica"]


class Order(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: Optional[str] = None
    customer: Customer
    items: List[OrderItem]
    total: int
    payment: str
    status: OrderStatus = "nova"
    created_at: datetime = Field(default_factory=datetime.utcnow)


class StatusUpdate(BaseModel):
    status: OrderStatus
