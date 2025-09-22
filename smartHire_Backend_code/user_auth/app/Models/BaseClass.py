from sqlmodel import SQLModel,Field
from typing import Annotated , Union
from datetime import datetime , timezone

class BaseID():
    id:int|None=Field(default=None,primary_key=True)
    created_at:datetime=Field(default_factory=lambda : datetime.now(timezone.utc))
    updated_at:datetime=Field(default_factory=lambda : datetime.now(timezone.utc) , sa_column_kwargs={"onupdate":lambda : datetime.now(timezone.utc)} )
    

    