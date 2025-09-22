from fastapi import APIRouter
from app.api.V1.Routes  import relation
from app.api.V1.Routes import feed
connect=APIRouter()


connect.include_router(relation.connect , prefix="/relations" , tags=["relations"])
connect.include_router(feed.router , prefix="/feed" , tags=["relations"])
