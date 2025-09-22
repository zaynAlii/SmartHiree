from fastapi import FastAPI ,APIRouter,HTTPException,status,Depends,Path,BackgroundTasks
from app.Models.userModel  import UserCreate , UserUpdate  
from sqlmodel import SQLModel ,Session
from app.api.deps import GET_SESSION
from app.core.loging import logConfig
from app.crud.userCrud import boy
from typing import Annotated , Any
from app.api.deps import Current_User
from app.Models.userModel import BackResponse,TokenData,emailData
# from app.api.deps import Login_Dependncy
from fastapi.security.oauth2 import OAuth2PasswordRequestForm
from app.api.deps import GET_PRODUCER




router = APIRouter()

logger=logConfig(__name__)

    
# def UsersRegistration(User:UserCreate,session:GET_SESSION):
@router.post("/regiter")
async def UsersRegistration(user:UserCreate,session:GET_SESSION,producer:GET_PRODUCER ,back_groundTasks:BackgroundTasks):
    try:
        
        # return user
        logger.info("User Creation Executing ")
        # return "okokokok"
        # return user

        # code for Registration 
        resonse:TokenData=await boy.Registration(usercrate=user,session=session,producer=producer)
        # return resonse
        # return "jdbjnsjnsjsnksnjsskjj"
        if resonse.access_token and resonse.username and resonse.email:
        #      user_data={"username":resonse.username,"email":resonse.email}
             return  {"id":resonse.id,"username":resonse.username,"token":resonse.access_token}   
            #  back_groundTasks.add_task(boy.email_sending_background_task,daeta=user_data)
        
        
    except HTTPException as e:
        raise HTTPException(
            status_code=status.HTTP_302_FOUND,
            detail=f"{"User Found  PLease Uses another username"}"
        )     from e
    
    except  Exception as e:
        logger.error(e)   
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{e}"
        )   from e  






@router.post("/login/access_token",)
def Login(formData:Annotated[OAuth2PasswordRequestForm,Depends()],session:GET_SESSION):
    try:
        
        logger.info("Login Executing ")
        # return formData.username
        return boy.Login(data={"username":formData.username,"password":formData.password},session=session)
        
        
    except HTTPException as e :
        raise e
           
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{e}"
        )  from e   




        # Profile Management:
        # Allow users to view and update their profile information.

# @router.patch("/profile/{id}")
# def ProfileManagement(*,id:int=Path(ge=1),session:GET_SESSION,data:UserUpdate):
@router.get("/profile/",response_model=BackResponse)
def GetUserInfo(user:Current_User):
    
    """
        GET the User Information ,  exclude Password
    """
    
    return user


    
@router.patch("/profile")    
def UpdateTheUser(session:GET_SESSION,data:UserUpdate,user:Current_User):
    
    """
        
        # i will decode token then fetch the id from the token then make queries to db 
        User can update their data  
             
    """

    try:
        
        logger.info("Profile Management Exxecuting")
        return boy.ProfileManagement(data=data,session=session,user=user)
        
        ...
    
    
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{e}"
        )  from e

    
    
@router.get("/getIdByusername/{username}")
def getIdByUsernamee(username:str, session:GET_SESSION):
    try:
        return boy.getUserIdByUsername(username=username, session=session)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{e}"
        )  from e    
        
# @router.post("/profile/{id}/password")
# def PasswordManagement():
    
#     """
#        Password Management
#        When user Forget their Passwords. they click on forget  password option   and will create new password.     ( i will use Email service Here . Another   MICROService    )
       
#     """
    
#     ...
    



    