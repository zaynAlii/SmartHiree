from fastapi import HTTPException , status,UploadFile
from sqlmodel import Session  , select
from app.models import certifications_model
from sqlalchemy.orm import selectinload , joinedload , Load 
from app.models import teacher_model
import uuid
import os
from typing import Any , List


class CertificationCrud():
    
    async def post_certification(self,*, teacher_id: int,text: str="",image_files: List[UploadFile],session: Session):
        # Define allowed image types
        # print(teacher_id)
        # return 
        allowed_image_types = {"jpg", "png", "jpeg", "pdf"}

        # Fetch the teacher from the database
        # teacher = session.query(Teacher).filter(Teacher.id == teacher_id).one_or_none()
        teacher:teacher_model.Teacher=session.exec(
            select(teacher_model.Teacher)
            .where(teacher_model.Teacher.id == teacher_id)
        ).one_or_none()
        if not teacher:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"Teacher with id {teacher_id} not found"
            )

        # Directory to save the uploaded files
        base_path = "app/usersCertifications/certifi/"
        teacher_directory = os.path.join(base_path, teacher.username)
        os.makedirs(teacher_directory, exist_ok=True)

        # Initialize a list to keep track of valid certifications
        valid_certifications = []

        # Process each uploaded file
        for image_file in image_files:
            file_ext = image_file.filename.split(".")[-1].lower()
            if file_ext not in allowed_image_types:
                # Skip invalid files and continue with the next one
                continue

            # Generate a unique filename
            file_name = f"{uuid.uuid4()}.{file_ext}"
            file_path = os.path.join(teacher_directory, file_name)
            
            splitPathis=file_path.split('/')
            newPathis="/".join(splitPathis[1:])
            
            
            # Save the file
            with open(file_path, "wb") as f:
                f.write(await image_file.read())

            # Create a new certification record
            certification =certifications_model.Certification(
                text=text,
                certi_path_images=newPathis,
                certi_type=file_ext
            )
            valid_certifications.append(certification)

        # Append valid certifications to the teacher and commit to the database
        if valid_certifications:
            teacher.certifications.extend(valid_certifications)
            session.add(teacher)
            session.commit()

        # Return the list of valid certifications
        return teacher.certifications

    # async def POst_certification(self,*,teacher_id:int,text:str="" ,image_file:Any,session:Session):
    #     try:
    #         # teacher=session.get(teacher_model.Teacher,teacher_id)
    #         image_type:list[str]=["jpg","png","jpeg","pdf"]
    #         fileExt= image_file.content_type.split("/")[1]
    #         if fileExt  not in image_type:
    #             raise HTTPException(
    #                 status_code=status.HTTP_400_BAD_REQUEST,
    #                 detail="Invalid image type"
    #             )
            
    #         file_name=f"{uuid.uuid4()}.{image_file.content_type.split("/")[-1]}"
            
    #         teacher:teacher_model.Teacher=session.exec(
    #             select(teacher_model.Teacher)
    #             .options(selectinload(teacher_model.Teacher.certifications), Load(teacher_model.Teacher).raiseload("*"))
    #             .where(teacher_model.Teacher.id == teacher_id)
    #             ).one_or_none()
            
    #         if not teacher:
    #             raise HTTPException(
    #                 status_code=status.HTTP_404_NOT_FOUND,
    #                 detail=f"Teacher with id {teacher_id} not found"
    #             )
            
    #         if fileExt not  in image_type:
    #             raise HTTPException(
    #                 status_code=status.HTTP_400_BAD_REQUEST,
    #                 detail="Invalid image type"
    #             )
                
    #         pathIs="app/usersCertifications/certifi/"
    #         newDirectory=teacher.username
    #         # newDirectory="zaen"
    #         pathIs=os.path.join(pathIs, newDirectory)
            
    #         try:
    #             ...
    #             # return pathIs
    #             os.mkdir(pathIs)
    #             print("Directory Created")
    #             myPathIs=os.path.join(pathIs, file_name)
    #             splitPathIs=myPathIs.split("/")
    #             newPathIs="/".join(splitPathIs[1:])
    #             try:
    #                 with open(myPathIs, "wb") as f:
    #                     f.write(await image_file.read())

    #                 certification:certifications_model.Certification=certifications_model.Certification(text=text, certi_path_images=newPathIs, certi_type=fileExt)
    #                 # return certification
    #                 teacher.certifications.append(certification)
    #                 session.add(teacher)
    #                 session.commit()
    #                 return teacher.certifications
    #             except FileExistsError as e:
    #                 raise HTTPException(
    #                     status_code=status.HTTP_400_BAD_REQUEST,
    #                     detail=f"{e} , picture not uploaded   due to connection , the internet is unstable"
    #                 ) from e
                
    #         except FileExistsError as e :
                
    #             print("Directory already exist")
    #             myPathIs=os.path.join(pathIs, file_name)
    #             splitPathIs=myPathIs.split("/")
    #             newPathIs='/'.join(splitPathIs[1:])
    #             try:
    #                 with open(myPathIs, "wb") as f:
    #                     f.write(await image_file.read())
                    
    #                 certification:certifications_model.Certification=certifications_model.Certification(text=text ,certi_path_images=newPathIs,certi_type=fileExt)        
    #                 # return certification
    #                 teacher.certifications.append(certification)
    #                 session.add(teacher)
    #                 session.commit()
    #                 return teacher.certifications
                
    #             except FileExistsError as e:
    #                  raise HTTPException(
    #                     status_code=status.HTTP_400_BAD_REQUEST,
    #                     detail=f"{e} , picture not uploaded   due to connection , the internet is unstable"
    #                 ) from e
            
    #         except Exception as e:
    #             raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=f"{e}") from e    
                
    #     except  Exception as e:
    #         raise HTTPException (
    #             status_code=status.HTTP_400_BAD_REQUEST,
    #             detail=f"{e}"
    #         )  from e
            
                
    def deleteCertifications(self, certification_id:int , session:Session):
        try:
            certification=session.get(certifications_model.Certification, certification_id)
            if not certification:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail=f"Certification with id {certification_id} not found"
                )
            session.delete(certification)
            session.commit()
            return {"message": "Certification deleted successfully"}
        except Exception as e:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=f"{e}") from e
            
certifi=CertificationCrud()



            
