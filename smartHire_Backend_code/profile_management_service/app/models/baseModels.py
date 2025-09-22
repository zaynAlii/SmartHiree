from sqlmodel import SQLModel , Field
from datetime import datetime , timezone
# import pytz

class BaseIdModel(SQLModel):
    id: int |None = Field(default=None, primary_key=True)
    created_at: datetime = Field(default_factory=lambda : datetime.now(timezone.utc))
    updated_at:datetime|None=Field(default_factory=lambda:datetime.now(timezone.utc) , sa_column_kwargs={"onupdate":lambda:datetime.now(timezone.utc)})