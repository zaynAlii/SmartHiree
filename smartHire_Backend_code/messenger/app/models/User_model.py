from sqlmodel import SQLModel , Field, Relationship
from app.models.message_model import Message
from typing import Optional ,   Annotated , List,Union,Dict
class User(SQLModel , table=True):
    id:Optional[int]|None=Field(default=None,primary_key=True)
    username: Annotated[str,Field()]
    messages_sent: List["Message"] = Relationship(
        back_populates="sender",
        sa_relationship_kwargs={"foreign_keys": "Message.sender_id"}
        )
    messages_received: List["Message"] = Relationship(
        back_populates="receiver",
        sa_relationship_kwargs={"foreign_keys": "Message.receiver_id"}
        )
    