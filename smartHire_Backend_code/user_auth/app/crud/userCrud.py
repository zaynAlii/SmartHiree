from  fastapi import HTTPException , status , Depends
from app.Models.userModel import UserCreate,User,UserUpdate
# from app.api.deps import GET_SESSION
from sqlmodel import Session , select 
from app.core.loging import logConfig
from sqlalchemy.exc import IntegrityError
from app.core.security import get_hashed_password,create_Access_Token,Refresh_Token
from datetime import datetime , timedelta , timezone
from app.core.settings import settings
from app.core.security import verify_Password
from app.Models.userModel import emailData,TokenData
from requests import get , post
from app.core.utils import  load_error_json
from app.core import requests as request 
from aiokafka import AIOKafkaProducer
from  app.crud.producer import peroducer







logger=logConfig(__name__)

class ForUser():
    
    def Chk_User_Exist(self,*,username:str|None=None,email:str|None=None,session:Session):
     
     if username  and not email:
        user:User|None=session.exec(select(User).where(User.name==username)).one_or_none();
    #   if  user :
        #   raise HTTPException(status_code=status.HTTP_302_FOUND,detail="User  found  please change your username")
    #   return False
        return user
    
     elif  email and not username  :
        user:User|None=session.exec(select(User).where(User.email==email)).one_or_none();
        return user
  
  
    async def Registration(self,*,usercrate:UserCreate , session:Session ,producer:AIOKafkaProducer):
      
      try:
          
        #   print("Registration Executing " , usercrate)
        #   return  usercrate
          if isinstance(self.Chk_User_Exist(username=usercrate.name , session=session),User):
              raise HTTPException(status_code=status.HTTP_302_FOUND,detail="User  found  please change your Username") 
            
          if  isinstance(self.Chk_User_Exist(email=usercrate.email,session=session),User):
              raise HTTPException(status_code=status.HTTP_302_FOUND,detail="User  found  please change Your Eamil ") 
          
        #   return "okokokok hai"
          
          print(usercrate)
          R_User=User.model_validate(
              usercrate, update={"hashed_Password":get_hashed_password(usercrate.password)}
              )
          print(R_User)
          session.add(R_User)
          session.commit()
          
        #   Get the User from DB
          
          session.refresh(R_User)

        #   return R_User          
        #   return R_User
          await peroducer.post_Event(user_id=R_User.id,username=R_User.name , producer=producer , topic=settings.KAFKA_TOPIC_NAME) 

          #  Create Access Token          
          expireTime=settings.TOKEN_ACCESS_EXPIRTES_TIMES
          
          
          
          return TokenData(
             id=R_User.id ,
             access_token= create_Access_Token(data={"id":R_User.id,"username":R_User.name},expires=timedelta(days=expireTime)),
             username=R_User.name,
             email=R_User.email
          )
        
        #   return create_Access_Token(data={"id":Real_User.id,"username":Real_User.name},expires=timedelta(days=expireTime))
        
        
      except HTTPException as e:
          raise HTTPException(status_code=status.HTTP_302_FOUND,detail=f"{e.detail}") from  e 
      except Exception as e :
          logger.error(f"{e}")
          raise HTTPException(
              status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
              detail="unexpected Occur Thrown by server"
          )   from e

    
    
    def email_sending_background_task(self,*,daeta:emailData):
        ...
        # url = f"{settings.AUTH_SERVER_URL}/api/v1/login/access-token"
      
        response=request.RegistrationAccountEmail(daeta)
        
        print("################=============???????????????????????????????")
        
        if response.status_code==200:
            logger.info(f"Email sent successfully to {daeta.get("email")}")
            return response.json()
        
        
        return HTTPException(
            status_code=response.status_code,detail=load_error_json(response)
        )
    
    
             
        
        
        
    
    
    
    
    
    def __AuthenticateUser(self,username:str,password:str,session:Session) :
       ...
       user:User|None=session.exec(select(User).where(User.name==username)).one_or_none()
       
       if not user:
           raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,detail="Invalid UserName")
       
       if not verify_Password(password,user.hashed_Password):
           raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,detail="Invalid Password")     
       
       return user     
     
    def Login(self,*, data:dict[str,str] , session:Session):
        # return data
        try:
            username=data.get("username")
            password=data.get("password")
            user:User=self.__AuthenticateUser(username,password,session)
            # return user
            if user:
                #  Create Access Token
                expireTime=timedelta(days=settings.TOKEN_ACCESS_EXPIRTES_TIMES)
                token=create_Access_Token(data={"id":user.id , "username":user.name},expires=expireTime)
                return  {"id":user.id,"username":username,"token":token}   
                
                ...
            
            else :
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="User not Found , Please Chk Your Credentials "
                )    
             
            
        except HTTPException as e:
             raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="User not Found , Please Chk Your Credentials "
                )     from e 
                
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"An unexpected Erorr Occured" 
            ) from e
                
        
        
    def ProfileManagement(self,*,data:UserUpdate , session:Session,user:User):
        try:
            
            usar=data.model_dump(exclude_unset=True)
            user.sqlmodel_update(usar)
            
            session.add(user)
            session.commit()
            session.refresh(user)
            
            return user
            
            ...
    
                    
        except Exception as e :
            
            logger.error(e)
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"{e}"
            )        
            ...
    
    
    
    def getUserIdByUsername( self,*,username:str, session:Session):
          try:
              ...
              user:User|None=session.exec(select(User).where(User.name==username)).one_or_none()
              if not user:
                  raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
              return user.id
          except HTTPException as e:
              raise HTTPException(
                  status_code=status.HTTP_404_NOT_FOUND,
                  detail=f"{e.detail}"
              )
          except Exception as e:
              raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=f"{e}") from e    
           
    

boy=ForUser();    
    
    


    