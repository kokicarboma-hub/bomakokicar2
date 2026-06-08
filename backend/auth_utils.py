import os
import bcrypt
import jwt
from datetime import datetime, timedelta
from fastapi import HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

JWT_SECRET = os.environ.get("JWT_SECRET", "dev-secret")
JWT_ALGORITHM = os.environ.get("JWT_ALGORITHM", "HS256")
JWT_EXPIRE_DAYS = int(os.environ.get("JWT_EXPIRE_DAYS", 30))
ADMIN_EMAIL = os.environ.get("ADMIN_EMAIL", "").lower()

security = HTTPBearer(auto_error=False)


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode(), bcrypt.gensalt()).decode()


def verify_password(password: str, hashed: str) -> bool:
    try:
        return bcrypt.checkpw(password.encode(), hashed.encode())
    except Exception:
        return False


def create_token(user_id: str, email: str) -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "exp": datetime.utcnow() + timedelta(days=JWT_EXPIRE_DAYS),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def decode_token(token: str):
    try:
        return jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
    except jwt.PyJWTError:
        return None


def is_admin_email(email: str) -> bool:
    return bool(ADMIN_EMAIL) and email.lower() == ADMIN_EMAIL


async def get_current_user(
    creds: HTTPAuthorizationCredentials = Depends(security),
):
    if creds is None:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Not authenticated")
    payload = decode_token(creds.credentials)
    if not payload:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, "Invalid or expired token")
    return payload


async def get_current_user_optional(
    creds: HTTPAuthorizationCredentials = Depends(security),
):
    if creds is None:
        return None
    return decode_token(creds.credentials)


async def get_admin_user(payload=Depends(get_current_user)):
    email = payload.get("email", "")
    if not is_admin_email(email):
        raise HTTPException(status.HTTP_403_FORBIDDEN, "Admin only")
    return payload
