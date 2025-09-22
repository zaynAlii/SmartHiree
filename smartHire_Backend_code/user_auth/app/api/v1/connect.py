from fastapi import APIRouter
from app.api.v1.Routes import user
from app.api.v1.Routes import password_recovery


connect=APIRouter()

connect.include_router(user.router, prefix="/user",tags=["Users"] )
connect.include_router(password_recovery.router, prefix="/user",tags=["Users"] )

