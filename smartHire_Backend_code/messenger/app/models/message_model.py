from sqlmodel import SQLModel , Field ,Relationship
from typing import Optional  , TYPE_CHECKING

if TYPE_CHECKING:
    from app.models.User_model import User
    

class Message(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    content: str
    sender_id: int = Field(foreign_key="user.id")
    receiver_id: int = Field(foreign_key="user.id")
    # timestamp: datetime = Field(default_factory=datetime.utcnow)
    sender: "User" = Relationship(
        back_populates="messages_sent",
        sa_relationship_kwargs={"foreign_keys": "Message.sender_id"}
        )
    receiver: "User" = Relationship(
        back_populates="messages_received",
        sa_relationship_kwargs={"foreign_keys": "Message.receiver_id"}
        )