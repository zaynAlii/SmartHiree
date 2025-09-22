from fastapi import HTTPException , status , APIRouter  , Path
from app.models import education_model
from app.api.deps import Session_Depdnc
from app.crud.educationCrud import  edu

connect=APIRouter()


@connect.post("/{teacher_id}")
def post_Education(*,teacher_id:int=Path() ,data:education_model.CreateEducation,  session:Session_Depdnc):
    ...
    try:
        
        return edu.post_education(teacher_id=teacher_id,c_education=data,session=session)
    except  Exception as e:
        raise HTTPException (
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{e}"
        )  from e