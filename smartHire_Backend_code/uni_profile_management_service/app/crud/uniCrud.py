from sqlmodel import select , Session , Sequence 
from fastapi  import HTTPException , status , UploadFile
from sqlalchemy  import Engine
from sqlalchemy.orm import selectinload , joinedload , Load
from sqlalchemy.orm.attributes import flag_modified
from app.models import model
from app.models.TokenPayload import PayloadToken
import os 
import uuid

class UniVersityCrud():
    
    def CreateUni(self,*,username:str,uni_create:model.Unicreate,session:Session ):
        ...
        try:
            ...
            # print(uni_create)
            # return 
     
            uni:model.University = model.University(username=username,**uni_create.model_dump()) 
            uni.username = username
            session.add(uni)
            session.commit()
            session.refresh(uni)
            return uni
        

        except Exception as e:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))   from e 
    
    
    def updateUni(self, *,  uni_id:int, uni_update:model.UpdateModel, session:Session):
        try:
            uni = session.get(model.University, uni_id)
            if not uni:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="University not found")
            
            
            uni_data = uni_update.model_dump(exclude_unset=True)
            
            uni.sqlmodel_update(uni_data)
            # for key, value in uni_data.items():
            #     setattr(uni, key, value)
            session.add(uni)
            session.commit()
            session.refresh(uni)
            return uni
        except Exception as e:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))   from e

    async def profilePick(self,uni_id:int ,image_file:UploadFile, session:Session):
        try:
            
            
            profile:model.University = session.get(model.University,uni_id)
            if not profile:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                                    detail=f"Profile with id {teacherId} not found")
            
            
            Allowed_Imags_type:list[str]=["png","jpg","jpeg"]
            
            
            basePath:str="app/profilepick/"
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
            
            profile.logo_url=newPathIs
            
            session.add(profile)
            session.commit()
            return {"imageIs":f"{newPathIs}"}    
            
        except Exception as e:
            print(e)
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                                detail="Something went wrong")
     
    
            
    def getLimitedUsers(self,*,user:PayloadToken,session:Session):
        try:
            stmt = select(model.University).limit(10)
            results = session.exec(stmt)
            uni = results.all()
            
            usersExceptme=list(filter(lambda uniis: uniis.username != user.username, uni))
            return usersExceptme
        except Exception as e:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))   from e
    
    
    
    def getLimitedUniversityes(self,*,session:Session):
        try:
            stmt = select(model.University).limit(10)
            results = session.exec(stmt)
            uni = results.all()
            return uni
        except Exception as e:
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=str(e))   from e             

    def  getproFilebyteACHERusername(self, username:str , session :Session):
        ...
        try:
            ...
            profileIs=session.exec(select(model.University).where(model.University.username==username)).one_or_none()
            if not profileIs:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                                    detail=f"Profile with id {id} not found")
            
            return profileIs
            
                
        except HTTPException as e:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"{e.detail}"
            )
        
        except Exception as e:
            print(e)
            raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                                detail="Something went wrong"
            )  from e         

uniprofilecrud=UniVersityCrud()           
