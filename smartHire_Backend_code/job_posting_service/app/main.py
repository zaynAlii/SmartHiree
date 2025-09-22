from fastapi import FastAPI 
from fastapi.responses import RedirectResponse
from sqlmodel import SQLModel
from app.models import model
from app.core.db_settings import engine
from app.api.V1.connect import connect
from app.core.app_setting import setting
from contextlib import  asynccontextmanager
from starlette.middleware.cors import CORSMiddleware
from apscheduler.schedulers.background import BackgroundScheduler
from app.crud.jonposting  import uni_jobpost_crud
from app.api.deps  import Get_SESSION , sessionDeepndency
from functools import partial


def GetSeion(session: Get_SESSION):
    return session
    

def create_Table():
   SQLModel.metadata.create_all(engine)  

scheduler = BackgroundScheduler()

def start_scheduler():
    # session=sessionDeepndency()
    scheduler.add_job(
        # partial(uni_jobpost_crud.deactivate_expired_jobs, session),  # Pass session as argument
        uni_jobpost_crud.deactivate_expired_jobs,   # Pass session as argument
        # lambda: uni_jobpost_crud.deactivate_expired_jobs(sessionDeepndency()),  # Call with session as argument
        'interval', hours=1
     )
    scheduler.start()

@asynccontextmanager
async def lifespan(app:FastAPI):
    print("Starting Application")
    # create_Table()
    start_scheduler()
    yield
    print("Shutting down")
    
app = FastAPI(lifespan=lifespan)

# Initialize the scheduler

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(connect , prefix=f"{setting.API_V1_STR}" )


# alembic revision --autogenerate -m "Create a baseline migrations"
@app.get("/")
def pushToDocs()->RedirectResponse:
    return RedirectResponse(url="/docs")
