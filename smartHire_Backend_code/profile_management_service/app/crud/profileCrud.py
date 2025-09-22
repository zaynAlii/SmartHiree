from fastapi import HTTPException , Depends , status ,  UploadFile

from sqlmodel import Session,select
from sqlalchemy import and_
from sqlalchemy.orm import selectinload , joinedload 
from app.models import teacher_model
from app.models import teacher_model
from app.models import token
import os
import uuid





class ProfileCrud():
    
    
    # def chkUserExistsorNot(self,*,id:int,username:str):
    #     ...
    #     url="http://localhost:8002/currentuser"  #  the URL For user management service to get current user
    #     headers = {
    #         'Authorization': f'Bearer {token}',  # Include the token in the Authorization header
    #         'Content-Type': 'application/json'   # Set the content type, typically 'application/json'
    #      }
                
    
    def get_profile(self, user: str , session:Session):
        
        try:
            # print(user)
            # return 
            # return "okokoko"
            # profile = session.exec(select(teacher_model.Teacher).where(teacher_model.Teacher.username==user)).one_or_none()
            profile = session.exec(select(teacher_model.Teacher).where(teacher_model.Teacher.username==user)).one_or_none()
            if not profile:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                                    detail=f"Profile with name {user} not found")
            return profile
        
        except Exception as e:
            print(e)
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                                detail="Something went wrong")
        
        
        
        
    def create_profile(self,username:str, teacher:teacher_model.TeachrCreate, session:Session ):
        
        try:
            
            NewTeacher:teacher_model.Teacher = teacher_model.Teacher.model_validate(teacher)
            NewTeacher.username=username            
            
            session.add(NewTeacher)
            session.commit()
            session.refresh(NewTeacher)
            return NewTeacher
            
            
        except Exception as e:
            print(e)
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                                detail="Something went wrong")
        
        
    
    async def profilePick(self,teacherId:int ,image_file:UploadFile, session:Session):
        try:
            
            profile:teacher_model.Teacher = session.get(teacher_model.Teacher,teacherId)
            
            if not profile:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                                    detail=f"Profile with id {teacherId} not found")
            
            
            Allowed_Imags_type:list[str]=["png","jpg","jpeg"]
            
            
            basePath:str="app/profilePick/"
            DirectoryIs=os.path.join(basePath, profile.username)
            os.makedirs(DirectoryIs, exist_ok=True)
            file_ext=image_file.filename.split(".")[-1]
            if file_ext not in Allowed_Imags_type:
                raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                                    detail="Invalid image type")
                # return {"message":"Invalid image type"}

            file_name=f"{uuid.uuid4()}.{file_ext}"
            file_path=os.path.join(DirectoryIs, file_name)
            
            splitPathIs=file_path.split("/")
            newPathIs="/".join(splitPathIs[1:])
            
            with open(file_path, "wb") as f:
                f.write(await image_file.read())
            
            profile.profile_picture_url=newPathIs
            
            session.add(profile)
            session.commit()
            return {"imageIs":f"{newPathIs}"}    
            
        except Exception as e:
            print(e)
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                                detail="Something went wrong")
            
            
            
            
    def update_profile(self, username: str, profile_update: teacher_model.UpdateModel , session:Session):
      
      try:
        
        # print(profile_update)  
        # return
        profile_to_update = session.exec(select(teacher_model.Teacher).where(teacher_model.Teacher.username==username)).one_or_none()
        # print(profile_to_update)
        # return profile_to_update
        if not profile_to_update:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                                detail=f"Profile with id {username} not found")
        # return profile_to_update
        profile_data=profile_update.model_dump(exclude_unset=True)
        
        profile_to_update.sqlmodel_update(profile_data)
        session.add(profile_to_update)
        session.commit()
        session.refresh(profile_to_update)        
        return profile_to_update
      except Exception as e:
            print(e)
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                                detail="Something went wrong")


    
    def getteacherByname(self, username:str, session:Session):
        try:
            teacher=session.exec(select(teacher_model.Teacher).where(teacher_model.Teacher.username==username)).one_or_none()
            if not teacher:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                                    detail=f"Teacher with name {username} not found")
            return teacher
        except Exception as e:
            print(e)
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                                detail="Something went wrong")

    def getAllTeachrerexceptMe(self,user:token.payloadData, session:Session):
        try:
            teachers=session.exec(select(teacher_model.Teacher).limit(10)).all()
            
            if not teachers:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                                    detail=f"Teacher with name {user.username} not found")
            # exceptuserIs=list(filter(lambda : , teachers))
            usersExceptreal=list(filter(lambda teacher: teacher.username != user.username, teachers))
            
            # if not exceptuserIs:
            #     raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
            #                         detail=f"Teacher with name {user.username} not found")
            return usersExceptreal
            # return teachers
        except Exception as e:
            print(e)
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                                detail="Something went wrong"
            )
    
    
    # def getAllTeachrerexceptMe(self , * ,session:Session):
    def getAllTeachrLimit_10(self , * ,session:Session):
        try:
            teachers=session.exec(select(teacher_model.Teacher).limit(10)).all()
            return teachers
        except Exception as e:
            print(e)
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                                detail="Something went wrong"
            )            



    def getTeacherwholeProfile(self,*, user:token.payloadData, session:Session):
        try:
            ...
            profileIs=session.exec(select(teacher_model.Teacher)
                                #    .options(selectinload(teacher_model.Teacher.skills)
                                #             .selectinload(teacher_model.Teacher.certifications)
                                #             .selectinload(teacher_model.Teacher.educations))
                                   .where(teacher_model.Teacher.username==user.username)
                                   ).one_or_none()
            
            
            # print(profileIs)
            if not profileIs:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                                    detail=f"Profile with name {user.username} not found")
            
            # return profileIs    
            
            
            
            print("----->",profileIs.skills)
            print("----->",profileIs.certifications)
            print("----->",profileIs.educations)
            
            
            return {
                "teacherIs":profileIs,
                "skills" : profileIs.skills,
                "certifications" : profileIs.certifications,
                "educations" : profileIs.educations
            }
            
            
        except  HTTPException as e:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"{e.detail}"
            ) from e 
            
                
        except Exception as e:
            print(e)
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                                detail="Something went wrong"
            ) 
            
            
    def getproFilebyteACHERusername(self,username:str , session:Session):
        try:
            profileIs=session.exec(select(teacher_model.Teacher).where(teacher_model.Teacher.username==username)).one_or_none()
            if not profileIs:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                                    detail=f"Profile with id {id} not found")
            
            
            return {
                "teacherIs":profileIs,
                "skills" : profileIs.skills,
                "certifications" : profileIs.certifications,
                "educations" : profileIs.educations
            }
        
        except HTTPException as e:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"{e.detail}"
            )
        
        except Exception as e:
            print(e)
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                                detail="Something went wrong"
            )        

techer=ProfileCrud()    