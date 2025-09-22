from fastapi import APIRouter , Depends , status ,HTTPException,Query,Path
from typing import Annotated , Union 
from app.api.deps import GET_SESSION
from app.Models.userModel import UpdatePassword,NewPassword
from app.api.deps import Current_User
from app.core.security import verify_Password,get_hashed_password
from app.crud.userCrud import boy
from app.Models.userModel import User
from app.core import requests  as request 
from app.core.utils import load_error_json
from app.core.utils import Verify_Email_reset_Token



router=APIRouter()


@router.patch("/password/user")
def update_Password(session:GET_SESSION , data:UpdatePassword , currentUser:Current_User):
    ...
    """
    Update the password 
    """
    if not verify_Password(data.current_password,currentUser.hashed_Password):
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,detail="Incorrect Password")
    
    elif data.current_password == data.new_password:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,detail="New password canot be the same as the current password")
            
    
    hashed_Password=   get_hashed_password(data.new_password)
    
    currentUser.hashed_Password=hashed_Password
    session.add(currentUser)
    session.commit()
    return "Password Updated Successfully !"




@router.post("/reset-password/user/{email}",tags=["Wrapper"])
def Forget_Password_user(email:Annotated[str,Path()],session:GET_SESSION):
    ...
    """
    Wrapper endpoint that will make request to the email server 
    
    """
    user:User|None=boy.Chk_User_Exist(email=email)
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="user not found ,Email incorrect , not found in the system "
        )
        
    
    response=request.passwordRecoveryEmail(email)   
    if response.status_code==200:
        return response.json()
    
    return HTTPException(
        status_code=response.status_code , 
        detail=load_error_json(response)
    )  
    
    
    
    
    
    



@router.post("/reset-password/")
def reset_passwords(session:GET_SESSION , data:NewPassword ):
    ...
    
    """
    Reset The Password of user
    """
    
    email= Verify_Email_reset_Token(token=data.token)
    
    if not email:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED , detail="Invalid Token, Token is expired Brother  "
        )
    
    user:User= boy.Chk_User_Exist(email=email,session=session)    
        
    if not user:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="User not found in the system ")
    
    elif not  user.is_active :
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Inactive User ")
    
    hashed_password=get_hashed_password(data.new_Password)
    
    user.hashed_Password=hashed_password
    
    session.add(user)
    session.commit()
    return "Password Updated  Successfully !"




        

     
        
   
         
    