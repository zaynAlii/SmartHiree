from sqlmodel import SQLModel , Field
from pydantic import model_validator
class PayloadToken(SQLModel):
    ...
    id:int
    username:str
    
class JopapplicationIds(SQLModel):
    ...
    listofIds:list[int]|None=Field(default=None)    