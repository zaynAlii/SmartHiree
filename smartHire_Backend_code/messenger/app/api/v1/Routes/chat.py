from fastapi import APIRouter, WebSocket, HTTPException, Depends  , WebSocketDisconnect , status
from app.api.deps import getSession , GET_TOKEN_DATA
from sqlmodel import select , Session
from app.models.User_model import User
from app.models.message_model import Message
from typing import List , Annotated , Union , Optional , Literal
import json
from sqlalchemy import func
# from rest_framework import status




router=APIRouter()



connected_users = {}




async def handle_message(sender: str, message: str):
    """
    Handle incoming messages and route them to the correct recipient.
    Message format: {"to": "recipient_username", "message": "Hello!"}
    """
    try:
        
        message_data = json.loads(message)
        recipient = message_data.get("to")  # Extract recipient username
        message_text = message_data.get("message")  # Extract message content
        
        

        # Ensure the recipient is connected
        if recipient in connected_users:
            recipient_ws = connected_users[recipient]
            # Forward the message to the recipient
            await recipient_ws.send_text(json.dumps({"from": sender, "message": message_text}))
            print(f"Message from {sender} to {recipient}: {message_text}")
        else:
            print(f"User {recipient} is not connected.")
    except json.JSONDecodeError:
        print("Invalid message format.")



@router.websocket("/ws/{username}")
async def websocket_endpoint(websocket: WebSocket, username: str, session: Session = Depends(getSession)):
    # Verify the user exists
    user = session.exec(select(User).where(User.username == username)).first()
    if not user:
        await websocket.close()
        raise HTTPException(status_code=404, detail="User not found")
    print("=====>",user)
    # Accept the WebSocket connection
    await websocket.accept()
    connected_users[username] = websocket
    try:
        while True:
            data = await websocket.receive_text()
            
            print("=======>",type(data))
            message_data = json.loads(data)
            recipient = message_data.get("to")  # Extract recipient username
            message_text = message_data.get("message")  # Extract message content
            # print("=======>", recipient, message_text)
            receiver = session.exec(select(User).where(User.username == recipient)).first()
            if not receiver:
                await websocket.send_text(f"Error: User '{recipient}' not found.")
                continue
        
            new_message = Message(
                content=message_text,
                sender_id=user.id,
                receiver_id=receiver.id,
                # timestamp=datetime.utcnow()
            )
            session.add(new_message)
            session.commit()
            session.refresh(new_message)

        # Ensure the recipient is connected
            if recipient in connected_users:
                recipient_ws = connected_users[recipient]
                # Forward the message to the recipient
                await recipient_ws.send_text(json.dumps({"id": new_message.id, "content": new_message.content,"sender_id": new_message.sender_id,"receiver_id": new_message.receiver_id }))
                print(f"Message from {username} to {recipient}: {message_text}")
            else:
                print(f"User {recipient} is not connected.")
            
            # receiver_username, message_content = data.split(":", 1)
            
            # print(receiver_username , message_content)
            # Find the receiver
            
            # Save the message to the database
            
            # Deliver the message in real-time if the receiver is connected
            # if receiver_username in connected_users:
            #     await connected_users[receiver_username].send_text(f"{username}: {message_content}")
    except WebSocketDisconnect:
        # Remove the user from connected users
        del connected_users[username]
        
        


@router.get("/conversation/{user2}",)
def get_conversation(user2: str,user:GET_TOKEN_DATA , session: Session = Depends(getSession)):
    """
    Get the conversation history between two users.
    :param user1: Username of the first user.
    :param user2: Username of the second user.
    :return: List of messages exchanged between the two users.
    """
    
    user1=user.username
     
    # Get the user IDs for the usernames
    query_user1 = select(User).where(User.username == user1)
    query_user2 = select(User).where(User.username == user2)
    user1_obj = session.exec(query_user1).first()
    user2_obj = session.exec(query_user2).first()

    if not user1_obj or not user2_obj:
        raise HTTPException(status_code=404, detail="One or both users not found")

    # Query messages exchanged between the two users
    query_messages = (
        select(Message)
        .where(
            (Message.sender_id == user1_obj.id) & (Message.receiver_id == user2_obj.id)
            | (Message.sender_id == user2_obj.id) & (Message.receiver_id == user1_obj.id)
        )
        .order_by(Message.id)  # Optional: Order messages by their ID (or timestamp if you have one)
    )
    messages = session.exec(query_messages).all()

    return messages      




@router.get("/users/{username}")
def get_users(username:str ,session:Annotated[Session,Depends(getSession)]):
    """
    Get a list of all users.
    :return: List of all users.
    """
    try:
        
        users = session.exec(
        select(User).where(
            func.lower(User.username).like(f"%{username.lower()}%")  
        )
        ).all()
        if users:
            return users
        else:
            raise HTTPException(status_code=404, detail="No users found")
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error from consumer code in add user user  consumer  (Feed service ) :   {str(e)}"
        ) from e



@router.get("/chat-users/",)
def get_chat_users( user:GET_TOKEN_DATA, session: Annotated[Session,Depends(getSession)]):
    """
    Get a list of users with whom the given user has had conversations.
    :param username: The username of the user whose chat list is requested.
    :return: List of usernames the user has chatted with.
    """
    username= user.username
    # Get the user ID for the given username
    user_query = select(User).where(User.username == username)
    user = session.exec(user_query).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Query messages where the user is either sender or receiver
    query = select(Message).where(
        (Message.sender_id == user.id) | (Message.receiver_id == user.id)
    )
    
    messages = session.exec(query).all()

    # Extract unique user IDs from messages
    user_ids = set()
    for message in messages:
        if message.sender_id != user.id:
            user_ids.add(message.sender_id)
        if message.receiver_id != user.id:
            user_ids.add(message.receiver_id)

    # Get the usernames for the collected user IDs
    users_query = select(User).where(User.id.in_(user_ids))
    chat_usernames = session.exec(users_query).all()

    return chat_usernames
        
    