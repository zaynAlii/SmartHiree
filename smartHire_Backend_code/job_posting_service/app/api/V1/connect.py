from fastapi import APIRouter
from app.api.V1.Routes import jobPosting

connect=APIRouter()

connect.include_router(jobPosting.router , prefix="/jobposting" , tags=["jobposting"])


