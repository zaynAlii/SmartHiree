from fastapi import FastAPI
from sqlmodel import SQLModel
from fastapi.responses import RedirectResponse
from app.core.settings import settings
from app.core.loging import logConfig
from app.Models  import userModel  
from app.core.db_settings import engine 
from contextlib import asynccontextmanager
from starlette.middleware.cors import CORSMiddleware

from app.api.v1.connect import connect 

logger = logConfig(__name__)

def create_table():
    SQLModel.metadata.create_all(engine)


@asynccontextmanager
async def lifespan(app:FastAPI):
   ...
   
   logger.info("Server has been Started")
#    logger.info("Tables Creating")   
#    create_table()    

   yield 
   
   logger.info("Server has stoped")
   
   
app:FastAPI=FastAPI(lifespan=lifespan)

origins = [
    "http://localhost:3000",  # Your Next.js app
    # Add other origins if needed
]

if settings.BACKENED_CORS:
   app.add_middleware(
      CORSMiddleware,
    #   allow_origins=[str(origin).strip("/") for origin in settings.BACKENED_CORS],
      allow_origins=["*"],
       allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
   )

app.include_router(connect,prefix=f"/{settings.API_V1_STR}",)


# url=f"{settings.EMAIL_SERVER_URL}/api/v1/password/recovery"

# query_params = {
#    "email": f"hello2gmail.com"
#    }

# full_url = requests.Request('POST', url, params=query_params).prepare().url
# print("Full URL with query parameters:", full_url)


@app.get("/")
def root():
    return  RedirectResponse(url="/docs") 


