from fastapi import FastAPI , HTTPException ,  WebSocket, WebSocketDisconnect, Depends 
from fastapi.responses import RedirectResponse
from contextlib import asynccontextmanager
from sqlmodel import SQLModel , select , Session
from app.models.User_model import User
from app.models.message_model import Message
from typing import List
from app.core.db import engine
from app.api.v1 import connect
from starlette.middleware.cors import CORSMiddleware
from app.core.app_settings import setting
import  asyncio
from app.crud.addUser_consumer import Add_MessangerUser


# from sqlmodel import Session, 
# from database import get_session
# from models import User, Message
from datetime import datetime





def CreateTables():
    ...
    SQLModel.metadata.create_all(engine)

@asynccontextmanager
async def lifespan(app:FastAPI):
    print("Starting up...")
    # CreateTables()
    task_1=asyncio.create_task(Add_MessangerUser(setting.KAFKA_TOPIC_Account_Created,setting.BOOTSTRAP_SERVER_KAFKA_URL,engine))
    
    try:
        
     yield
    finally :
        task_1.cancel()
        await asyncio.gather(task_1, return_exceptions=True)    
    
    print("Shutting down...")






# app:FastAPI=FastAPI()
app:FastAPI=FastAPI(lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(connect.connect , prefix=setting.API_V1_STR)






@app.get("/")
def root():
    return RedirectResponse(url="/docs")

@app.get("/hello")
def roots():
    return RedirectResponse(url="/docs")




    
    