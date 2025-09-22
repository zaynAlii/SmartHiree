from fastapi   import HTTPException , status, Path ,Query , APIRouter  , UploadFile
from typing import Annotated , Optional
from app.models import model
from app.api.deps  import GET_TOKEN , Get_SESSION , GET_PRODUCER
from app.crud.jonposting  import uni_jobpost_crud
from app.models.TokenPayload import  JopapplicationIds
router=APIRouter()

@router.post("/create_job")
# def createPOst( uni_data:model.BasePost,  user:GET_TOKEN , producer:GET_PRODUCER , session:Get_SESSION):
def createPOst( post_data:model.BasePost,  user:GET_TOKEN  , session:Get_SESSION):
# def createPOst(   user:GET_TOKEN  , session:Get_SESSION):
    ...
    try:
        ...

        conversioned:model.BasePost_timeconversion=model.BasePost_timeconversion(**post_data.model_dump())
        convsersion_2:model.BaseModel_withdatetime=model.BaseModel_withdatetime(**conversioned.model_dump())
        # print(conversioned)
        # return 
        return uni_jobpost_crud.createPost(uni_data=user , post_create=convsersion_2 , session=session)
    except HTTPException as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{str(e.detail)}"
        ) from e.detail
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{str(e)}"
        ) from e
        
@router.get("/get_all_post")        
def getAllPost(*,user:GET_TOKEN,timezone:str=Query() , session:Get_SESSION):
    ...
    try:
        ...
        print(timezone)
        return uni_jobpost_crud.getAllPost(uni_data=user, session=session)
    except HTTPException as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{str(e.detail)}"
        ) from e.detail
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{str(e)}"
        ) from e
        
        
@router.post("/appliedtojob/{jobpost_id}")
async def User_applying_toJob(*,jobpost_id:int=Path(),user_data:GET_TOKEN ,applier_data:model.JonApplicationBase_2 ,producer:GET_PRODUCER,session:Get_SESSION):
# async def User_applying_toJob(*,jobpost_id:int=Path(),user_data:GET_TOKEN ,producer:GET_PRODUCER,session:Get_SESSION):
    ...
    try:
        ...
        # print("user_data", user_data)
        # print("data", applier_data)
        return  await  uni_jobpost_crud.jobAppliers(user=user_data, applierData=applier_data, producer=producer, jobpost_id=jobpost_id, session=session)
        
    except HTTPException as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{str(e.detail)}"
        ) from e.detail
    except  Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{str(e)}"
        ) from e    

@router.post("/appliedtojob/image/{jobapp_id}")
async def User_applying_toJob(*, jobapp_id:int=Path(), image_file:UploadFile, session:Get_SESSION):
    ...
    try:
        ...
        # print("user_data", user_data)
        # print("data", applier_data)
        return  await  uni_jobpost_crud.jobAppliersettingpick(jobapp_id=jobapp_id, image_file=image_file, session=session)

    except HTTPException as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{str(e.detail)}"
        ) from e.detail
    except  Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{str(e)}"
        ) from e        
        
        #  getting Job infooo  
@router.get("/jobinfo/{jobpost_id}")
def infoJob(*,jobpost_id:int , session:Get_SESSION):
    ...
    try:
        ...
        return uni_jobpost_crud.getJobInfo(jobpost_id=jobpost_id, session=session)
    except HTTPException as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{str(e.detail)}"
        ) from e.detail
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{str(e)}"
        ) from e        
        

@router.get("/getapplier/{uni_id}/{jobpost_id}")
def getAppliers(*, uni_id:int=Path(), jobpost_id:int=Path(), session:Get_SESSION):
    ...
    try:
        ...
        return uni_jobpost_crud.getAppliers_specific_job(jobpost_id=jobpost_id,univeristy_id=uni_id,session=session)

    except HTTPException as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{str(e.detail)}"
        ) from e.detail
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{str(e)}"
        ) from e    

@router.get("/getallactivejobs")
def getActiveJobs(*, session:Get_SESSION):
    ...
    try:
        ...
        return uni_jobpost_crud.getActiveJobs(session=session)
    except HTTPException as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{str(e.detail)}"
        ) from e.detail
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"{str(e)}"
        ) from e    
        




#  this will return all the kjob id where user has applied for 
@router.get("/getalljobsofuser")
def  specificUserJobsApplications(*, user:GET_TOKEN , session:Get_SESSION):
    ...
    try:
        ...
        # print(user)
        return uni_jobpost_crud.getSpecificUserJobs(user=user, session=session)
    # except HTTPException as e:
    #     raise HTTPException(
    #         status_code=status.HTTP_404_NOT_FOUND,
    #         detail=f"{str(e.detail)}"
    #     ) from e.detail
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{str(e)}"
        ) from e     

@router.get("/getalljobsofuser/comp")
def  specificUserJobsApplications(*, user:GET_TOKEN , session:Get_SESSION):
    ...
    try:
        ...
        # print(user)
        # getSpecificUserJobscom
        return uni_jobpost_crud.getSpecificUserJobscom(user=user, session=session)
    # except HTTPException as e:
    #     raise HTTPException(
    #         status_code=status.HTTP_404_NOT_FOUND,
    #         detail=f"{str(e.detail)}"
    #     ) from e.detail
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{str(e)}"
        ) from e     
        
         
@router.get("/getappliersogjobs")
def getjobidofuni(user:GET_TOKEN , session:Get_SESSION):
    ...
    try:
        ...
        return  uni_jobpost_crud.Getappliers(university_id=user.id , session=session)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{str(e)}"
        ) from e
    ...         



@router.get("/getapplierfor_jobs/{job_id}")
def getAppliersForJobswithId(*,job_id:int=Path(), session:Get_SESSION):
    try:
        ...
        return uni_jobpost_crud.getAppliers_specific_job_2(id=job_id, session=session)
    
    except HTTPException as e:
        raise HTTPException (
            status_code=status.HTTP_404_NOT_FOUND,
            detail=f"{e.detail}"
        )    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{str(e)}"
        ) from e    
    
    
    
    
# @router.get("/getjobappofuser")
# def getjobappofusers    