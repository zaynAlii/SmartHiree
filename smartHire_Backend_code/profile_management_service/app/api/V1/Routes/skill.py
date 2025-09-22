from fastapi import HTTPException , status , APIRouter  , Path
from  app.api.deps import Session_Depdnc
from typing import Annotated
from app.models import skills_models
from app.crud.skillCrud import skill
# from app.crud import 
connect=APIRouter()

@connect.post("/{teacher_id}")
def post_Skills(*,teacher_id:int=Path() ,data:skills_models.CreateSkill,  session:Session_Depdnc):
    ...
    try:
        # print(teacher_id)
        # print("hello")
        # print(data)
        return  skill.post_Skill(teacher_id=teacher_id,skill=data,session=session)
        ...
        
    except  Exception as e:
        raise HTTPException (
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{e}"
        )  from e    
    