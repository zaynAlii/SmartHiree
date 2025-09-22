from sqlmodel import select , Session , Sequence 
from fastapi  import HTTPException , status , UploadFile
from sqlalchemy  import Engine
from sqlalchemy.orm import selectinload , joinedload , Load
from sqlalchemy.orm.attributes import flag_modified
from app.models import model , TokenPayload
from app.crud.producer  import Prodducer
from aiokafka  import AIOKafkaProducer
from sqlalchemy.orm  import joinedload , selectinload  , Load
from app.core.app_setting import setting
import pytz
from datetime import datetime 
from app.core.db_settings import engine
import os
import uuid
 


class JobPostCrud():
   def createPost(self,*,uni_data:TokenPayload.PayloadToken,post_create:model.BaseModel_withdatetime , session:Session):
      try:
         ...
         # print("uni_data", uni_data)
         # print(post_create.application_deadline)
         jobPost:model.JobPosting=model.JobPosting(**post_create.model_dump())
         jobPost.university_id=uni_data.id
         jobPost.username=uni_data.username
         
         timezoneIs=pytz.timezone(jobPost.timezone)
         timeaware_1=timezoneIs.localize(jobPost.application_deadline)
         
         timeaware_2=timezoneIs.localize(jobPost.quiz_date)
         
         jobPost.application_deadline=timeaware_1.astimezone(pytz.UTC)
         jobPost.quiz_date=timeaware_2.astimezone(pytz.UTC)
          
         # print(jobPost.id) 
         # print(jobPost.application_deadline)
         session.add(jobPost)
         session.commit()
         session.refresh(jobPost)
         return jobPost
         
      except HTTPException as e:
         raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{str(e.detail)}"
         ) from e
         
      except Exception  as e:
         raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{str(e)}"          
         ) from e
          
   def getAllPost(slef,*, uni_data:TokenPayload.PayloadToken, session:Session):
      try:
         #  at frontend handle the active  dues  jobs 
         statement=select(model.JobPosting).where(model.JobPosting.university_id==uni_data.id)
         result=session.exec(statement).all()
         return result
      except HTTPException as e:
          raise HTTPException(
             status_code=status.HTTP_400_BAD_REQUEST,
             detail=f"{str(e.detail)}"
          ) from e

      except Exception  as e:
          raise HTTPException(
             status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
             detail=f"{str(e)}"
          ) from e    
   
   async def jobAppliers(self, user:TokenPayload.PayloadToken , applierData:model.JonApplicationBase_2 , producer:AIOKafkaProducer,jobpost_id:int, session:Session):
      try:
         ...
         
         #  make sure no one can apply after deadline 
         ApplicationModel:model.JobApplication=model.JobApplication(**applierData.model_dump())
         
         ApplicationModel.teacher_id=user.id
         ApplicationModel.teacher_username=user.username
         ApplicationModel.job_id=jobpost_id        
         print(ApplicationModel)          
         session.add(ApplicationModel)
         session.commit()
         session.refresh(ApplicationModel)
         
         
         # await Prodducer.postEvent(applier_iid=ApplicationModel.id,userid=ApplicationModel.teacher_id , username=ApplicationModel.teacher_username,producer=producer,topic=setting.Topic_Applier)
         
         return ApplicationModel         
         
      # except HTTPException as e:
      #    raise HTTPException(
      #       status_code=status.HTTP_400_BAD_REQUEST,
      #       detail=f"{str(e.detail)}"
      #    ) from e

      except Exception  as e:
         raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{str(e)}"
         ) from e        
   
   
   
   async def jobAppliersettingpick(self,jobapp_id:int,image_file:UploadFile,session:Session):
        ...
        try:
           ...
           jobApp:model.JobApplication=session.get(model.JobApplication, jobapp_id)
           if not  jobApp:
              raise HTTPException(
                 status_code=status.HTTP_404_NOT_FOUND,
                 detail=f"Job Application not found"
              )
           
           basePathIs="app/jobapp/"
           DirectoryIs=os.path.join(basePathIs, jobApp.teacher_username)
           os.makedirs(DirectoryIs, exist_ok=True)
           
           fileExtIs=image_file.filename.split(".")[-1]
           filename=f"{uuid.uuid4()}.{fileExtIs}"
           
           file_path=os.path.join(DirectoryIs, filename)
           
           splitPathIs=file_path.split("/")
           newPathiS="/".join(splitPathIs[1:])
           
           with open(file_path, "wb") as f:
              f.write(await image_file.read())
              
           jobApp.image_url=newPathiS
           session.add(jobApp)
           session.commit()
           
           
           return {"success":"Done"}
              
              
              
              
           
           
         #   jobApp.image_url=
        except Exception as e:
             raise HTTPException(
               status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
               detail=f"{str(e)}"
             ) from e  
   
   def getAppliers_specific_job(self,jobpost_id:int , univeristy_id:int,session:Session):
      ...
      try:
         ...
         Jobpost:model.JobPosting=session.exec(select(model.JobPosting)
                                               .options(selectinload(model.JobPosting.haveAppliers) )
                                               .execution_options(populate_existing=True)
                                               .where(model.JobPosting.id==jobpost_id, model.JobPosting.university_id==univeristy_id)
                                               ).all()
         return Jobpost.haveAppliers                                             
                                               
                                               
         

      except Exception as e:
         raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{str(e)}"
         ) from e
         
         
   def getAppliers_specific_job_2(self,*,id:int, session:Session):
      try:

         Jobpost:model.JobPosting=session.exec(select(model.JobPosting)
                                               .options(selectinload(model.JobPosting.haveAppliers) )
                                               .execution_options(populate_existing=True)
                                               .where(model.JobPosting.id==id)
                                               ).one_or_none()
   
         if not Jobpost:
            raise HTTPException(
               status_code=status.HTTP_404_NOT_FOUND,
               detail=f"Job not found"
            )
         
         
         return Jobpost.haveAppliers      
      
      except HTTPException as e:
         raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"{str(e.detail)}"
         )
   
      except Exception as e:
         raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{str(e)}"
         ) from e
   def getJobInfo(self, jobpost_id:int, session:Session):
       
      try:
         ...
         Jobpost:model.JobPosting=session.get(model.JobPosting, jobpost_id)
         return Jobpost
      except Exception as e:
         raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{str(e)}"
         ) from e
         
         
   

# Define the function that will run periodically
   def deactivate_expired_jobs(self):
      try:
         # Get the current time in UTC
         # print(session)
         print("deactivate_expired_jobs")
         print("Agya hn me under heheheh")
         current_time = datetime.now(pytz.UTC)
         print("current_time", current_time)
         with Session(engine) as session:
         # Query all jobs where the application deadline is past and the job is still active
            expired_jobs:model.JobPosting = session.exec(select(model.JobPosting).where(model.JobPosting.application_deadline <= current_time, model.JobPosting.is_active == True)).all()
         
         
         # expired_jobs:model.JobPosting = session.exec(select(model.JobPosting)).all()
         
         # print("rp",expired_jobs)
            if not expired_jobs:
               return "No expired job posts found."
         
         # Deactivate each expired job  by is_active=False
            arrayofexpiredjobsModel:list[model.JobPosting]=[]
            for job in expired_jobs:
                  job.is_active = False
                  arrayofexpiredjobsModel.append(job)
                  # session.commit()
            
            session.add_all(arrayofexpiredjobsModel)
            session.commit()
               

         print(f"Deactivated {len(expired_jobs)} expired job posts.")
      except Exception as e:
         print(f"Error while deactivating expired jobs: {str(e)}")
         
   def getActiveJobs(self, session:Session):
      ...
      try:
         ...
         Activejobs:model.JobPosting=session.exec(select(model.JobPosting).where(model.JobPosting.is_active==True)).all()
         if not Activejobs:
            return "No Active job posts found."
        
         else :
            return Activejobs
      except Exception as e:
         raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{str(e)}"
         ) from e   
         
         
         
         
         
   def getSpecificUserJobs(self , * ,user:TokenPayload.PayloadToken , session:Session ):
      ...      
      
      try:
         ...
         
         if user.id:
            # print("hello")
            # ...
            alljobapp=session.exec(select(model.JobApplication.job_id).where(model.JobApplication.teacher_id==user.id)).all()
            # print("alljobapp", alljobapp)
            print("alljobapp", alljobapp)
           
            if not alljobapp:
               raise HTTPException (
                  status_code=status.HTTP_404_NOT_FOUND,
                  detail="No Job Application Found"
               )
               # return "No Job Application Found"	
            
            # print("---->",alljobapp)
            # alljobAppidsAre:list[int]=[]
            # for application in alljobapp:
            #    alljobAppidsAre.append(application.job_id)    
            
            return alljobapp
      
      except HTTPException as e:
         raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"{str(e.detail)}"
         ) 
      
           
      except Exception as e:
         raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{str(e)}"
         ) from e
         
   def getSpecificUserJobscom(self , * ,user:TokenPayload.PayloadToken , session:Session ):
      ...      
      
      try:
         ...
         
         if user.id:
            # print("hello")
            # ...
            alljobapp=session.exec(select(model.JobApplication.job_id).where(model.JobApplication.teacher_id==user.id)).all()
            
            alpostJobsAre=session.exec(select(model.JobPosting).where(model.JobPosting.id.in_(alljobapp))).all()
            
            # print("alljobapp", alljobapp)
            # print("alljobapp", alljobapp)
           
            if not alljobapp:
               raise HTTPException (
                  status_code=status.HTTP_404_NOT_FOUND,
                  detail="No Job Application Found"
               )
               # return "No Job Application Found"	
            if not alpostJobsAre:
               raise HTTPException (
                  status_code=status.HTTP_404_NOT_FOUND,
                  detail="No Job Application Found"
               )
            # print("---->",alljobapp)
            # alljobAppidsAre:list[int]=[]
            # for application in alljobapp:
            #    alljobAppidsAre.append(application.job_id)    
            
            return alpostJobsAre
      
      except HTTPException as e:
         raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"{str(e.detail)}"
         ) 
      
           
      except Exception as e:
         raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{str(e)}"
         ) from e
         
         
   def Getappliers(self,* ,university_id:int , session:Session):
      ...
      try:
         ...
         
         uniIs:model.JobPosting= session.exec(select(model.JobPosting).options(selectinload(model.JobPosting.haveAppliers)).where(model.JobPosting.university_id==university_id)).all()
         if not uniIs:
            raise HTTPException(
               status_code=status.HTTP_404_NOT_FOUND,
               detail="No Job Application Found"
            )
         
         
         dataReIs=[]
         counter=0
         for data in uniIs:
            
            appliersAre = data.haveAppliers
            
            obj =data.model_dump()
            
            obj["haveAppliers"]=appliersAre
            
            dataReIs.append(obj)
            
            ++counter
            
         return dataReIs   
            
            
            
         # print(uniIs)
         # print(uniIs.haveAppliers)
         
         
         
         
         return uniIs
      
      except HTTPException as e:
         raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"{str(e.detail)}"
         )   
         
      except Exception as e:
         raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{str(e)}"
         ) from e         
         
   

uni_jobpost_crud=JobPostCrud()           
