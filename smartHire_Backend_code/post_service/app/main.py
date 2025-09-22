from fastapi import FastAPI 
from sqlmodel import SQLModel
from  app.core.app_settings import setting
from app.core.db_setting import engine
from app.Models.test import test
import asyncio
from contextlib import asynccontextmanager
from app.api.v1 import connect as api_v1 
from app.crud.consumer  import L_consumer 
from app.core.db_setting import engine
from starlette.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

def create_table():
    SQLModel.metadata.create_all(engine)

@asynccontextmanager
async def lifespan(app:FastAPI):
    # producer  and consumer is starting!
     
    # logger.info("Starting up ...")
    # allowedOrigin=[str(origin).strip("/")  for origin in BACKEND_CORS_ORIGINS ] 
    # create_table()
    # print("at life span")
    task_1=asyncio.create_task(L_consumer("liked","commented",setting.BOOTSTRAP_SERVER_KAFKA_URL,engine))
    # print("allowed Origin",allowedOrigin)    
    try:
        print("Consumer taks have been started")
        yield
    except Exception as e:
        print(f"Error in consumer task: {e}")
    finally:
        task_1.cancel()
        await asyncio.gather(task_1, return_exceptions=True)   
        print("Consumer tasks have been canceled")
         
    # logger.info("App shuting down")
    
app:FastAPI = FastAPI(
    lifespan=lifespan
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/usersPost", StaticFiles(directory="app/usersPost"), name="images")








#create table

app.include_router(api_v1.connect,prefix=setting.API_V1_STR)




@app.get("/")
def home():
    return f"{"Post service in progress"}, {setting.SCHEMA_REGISTRY_URL}"


