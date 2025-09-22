from sqlmodel import SQLModel
from sqlmodel import Field

class TOKENPAYLOAD(SQLModel):
    id:int
    username: str 
    