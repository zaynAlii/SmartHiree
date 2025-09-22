from fastapi import APIRouter , Depends, HTTPException, status , Path , UploadFile
# from sqlmodel import Session
from app.api.deps import get_TokenData
from app.api.deps import Session_Depdnc
from app.crud.profileCrud import techer
from typing import Annotated
from app.models.teacher_model import TeachrCreate , UpdateModel
router=APIRouter()




@router.get("/me")
def get_user_profile(tokenData:get_TokenData,session:Session_Depdnc):
    ...
    try:
        ...
        # print(tokenData.usernameu)
        # return 
        return  techer.get_profile(user=tokenData.username,session=session)
    except HTTPException as e:
        raise HTTPException (
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{e}"
        )  from e
        
@router.get("/allis")
def gitwhileprofile(user:get_TokenData , session:Session_Depdnc):
    ...
    try:
        ...
        # print(user)
        # return 
        return techer.getTeacherwholeProfile(user=user ,  session=session)
    except HTTPException as e:
        raise HTTPException (
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{e}"
        )  from e        
            

@router.get("/user/{username}")
def getteacherByName(username:Annotated[str,Path()]  , session:Session_Depdnc):
    ...
    try:
        ...
        return techer.getteacherByname(username=username, session=session)
    except HTTPException as e:
        raise HTTPException (
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{e}"
        )  from e

@router.get("/limited/users")
def getLimitedUsers(*, user:get_TokenData , session:Session_Depdnc):
    ...
    try:
        # print(user)
        # return 
        ...
        return techer.getAllTeachrerexceptMe( user=user , session=session)
    except HTTPException as e:
        raise HTTPException (
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{e}"
        )  from e
        
@router.get("/limited/all")
def getLimitedAll(*, session:Session_Depdnc):
    ...
    try:
        # print(user)
        # return
        ...
        return techer.getAllTeachrLimit_10(session=session)
    except HTTPException as e:
        raise HTTPException (
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{e}"
        )  from e                
        

@router.post("/setup")
def Create_Profile(tokenData:get_TokenData, teacher:TeachrCreate , session:Session_Depdnc):
    ...
    try:
        ...
        return techer.create_profile( username=tokenData.username,teacher=teacher,session=session)
    except HTTPException as e:
        raise HTTPException (
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{e}"
        )  from e    
        

@router.post("/pick/{teacher_id}")
async def setProfilePick(*,teacher_id:int=Path(),fale:UploadFile ,  session:Session_Depdnc):
    ...
    try:
        # print(fale)
        # return 
        ...
        return await techer.profilePick(teacherId=teacher_id,image_file=fale , session=session)
    except HTTPException as e:
        raise HTTPException (
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{e}"
        )  from e

@router.patch("/id")
def Updates_Profile(data:UpdateModel , session:Session_Depdnc):
    ...        
    try:
        ...  
    except   Exception as e:
        raise HTTPException (
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{e}"
        )  from e   
        

@router.get("/getProfileData/{username}")
def GetProfile(*,username:str=Path(),session:Session_Depdnc):
    ...
    try:
        ...
        return techer.getproFilebyteACHERusername(username=username ,session=session )
    
    except  HTTPException as e:
        raise HTTPException (
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"{e.detail}"
        )  
    except   Exception as e:
        raise HTTPException (
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{e}"
        )  from e

@router.patch("/updateData")
def UpdateProfile(data:UpdateModel, tokenData:get_TokenData, session:Session_Depdnc):
    ...
    try:
        ...
        # return tokenData
        return techer.update_profile(profile_update=data, username=tokenData.username, session=session)
    except HTTPException as e:
        raise HTTPException (
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{e}"
        )  from e

        