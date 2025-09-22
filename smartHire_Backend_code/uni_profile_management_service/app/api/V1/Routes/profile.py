from sqlmodel  import Session 
from fastapi import HTTPException , status ,APIRouter  , Path , UploadFile 
from app.models import model
from app.crud.uniCrud import uniprofilecrud
from typing import Annotated
from app.api.deps  import Get_SESSION , Get_TOKEN_DATA
# from flask import session


connect=APIRouter()

@connect.post("/create_uni")
def create_uni(user:Get_TOKEN_DATA,uni:model.Unicreate,session:Get_SESSION):
    try:
       ...
    #    return "jusj"
    #    return uni
       return uniprofilecrud.CreateUni( username=user.username,uni_create=uni, session=session)
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))   from e

@connect.patch("/update_uni/{uni_id}")
def updateUniversityProfile(uni_id:Annotated[int,Path()], uni:model.UpdateModel, session:Get_SESSION):
    try:
        return uniprofilecrud.updateUni(uni_id=uni_id, uni_update=uni, session=session)
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))   from e
    
    
@connect.post("/pick/me/{uni_id}")    
async def setProfilePik(*,uni_id:int=Path() , image_file:UploadFile , session:Get_SESSION):
    ...
    try:
        ...
        return await uniprofilecrud.profilePick(uni_id=uni_id , image_file=image_file,session=session)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )  from e     
        
        
@connect.get("/limited/except/me")
def getLimitedUsers(*,user:Get_TOKEN_DATA, session:Get_SESSION):
    try:
        # print(user.username)
        return uniprofilecrud.getLimitedUsers(user=user,session=session)
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))   from e        
    


@connect.get("/limited/users")
def getLimitedUniversityes(*, session:Get_SESSION):
    try:
        return uniprofilecrud.getLimitedUniversityes(session=session)
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))   from e
# def gettalluniexceptme()    

@connect.get("/getprofilebyname/{username}")
def GetProfileByUsername(username:Annotated[str, Path()], session:Get_SESSION):
    ...
    try:
        ...
        return uniprofilecrud.getproFilebyteACHERusername(username=username ,session=session )
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))   from e    