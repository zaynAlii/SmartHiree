from fastapi import APIRouter

from app.api.v1.Routes import chat

connect= APIRouter()

connect.include_router(chat.router,prefix="/chat",tags=["chat"])
 