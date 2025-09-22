from sqlmodel  import SQLModel , Field , Column , Relationship
from typing import Annotated , List , Union , Optional
from sqlalchemy.dialects.postgresql  import JSON
from datetime import datetime  , timezone
from pydantic import model_validator
import pytz
from typing_extensions import Self
import re

class BasePost(SQLModel):
    ...
    title: str
    description: str
    location: Optional[str] = None
    skills_required: Optional[list[str]] = Field(sa_column=Column(JSON) , default_factory=list)    # Use JSON serialization for lists
    experience_needed: Optional[str] = None
    employment_type: Optional[str] = None  # E.g., "Full-time", "Part-time"
    salary_range: Optional[str] = None
    
    application_deadline: str = Field()  # Deadline for applications
    quiz_date: str = Field()  # Schedule for the quiz
    quiz_duration: Optional[int] = None  # Duration of the quiz in minutes
    timezone:Optional[str]=Field(default_factory=lambda :"")

    
class BasePost_timeconversion(BasePost):
    
        title: str
        description: str
        location: Optional[str] = None
        skills_required: Optional[list[str]] = Field(sa_column=Column(JSON) , default_factory=list)    # Use JSON serialization for lists
        experience_needed: Optional[str] = None
        employment_type: Optional[str] = None  # E.g., "Full-time", "Part-time"
        salary_range: Optional[str] = None

        application_deadline: datetime = Field()  # Deadline for applications
        quiz_date: datetime = Field()  # Schedule for the quiz
        quiz_duration: Optional[int] = None  # Duration of the quiz in minutes
        timezone:Optional[str]=Field(default_factory=lambda :"")
   
      
        @model_validator(mode="after")
        def  isoFormetTo_datetime(self):
                if isinstance(self.application_deadline, str):
                    try:  
                    #   print("self.utc_time", self.application_deadline)
                        self.application_deadline =datetime.fromisoformat(self.application_deadline)
                        self.quiz_date=datetime.fromisoformat(self.quiz_date)
                        return self
                    except ValueError as e:
                      raise ValueError(f"Invalid isoformat string: {self.utc_time}. Error: {str(e)}")


class BaseModel_withdatetime(SQLModel):
    title: str
    description: str
    location: Optional[str] = None
    skills_required: Optional[list[str]] = Field(sa_column=Column(JSON) , default_factory=list)    # Use JSON serialization for lists
    experience_needed: Optional[str] = None
    employment_type: Optional[str] = None  # E.g., "Full-time", "Part-time"
    salary_range: Optional[str] = None

    application_deadline: datetime = Field()  # Deadline for applications
    quiz_date: datetime = Field()  # Schedule for the quiz
    quiz_duration: Optional[int] = None  # Duration of the quiz in minutes
    timezone:Optional[str]=Field(default_factory=lambda :"")
                         
      

class JobPosting(BaseModel_withdatetime, table=True):
    id:Optional[int] = Field(default=None, primary_key=True)
    username:Optional[str]=Field(index=True)
    university_id: int = Field(index=True) 
    posted_at: datetime = Field(default_factory=lambda:datetime.now(timezone.utc))
    is_active: bool = Field(default=True)
    
    
    
    haveAppliers:Optional[list["JobApplication"]]=Relationship(
        back_populates="havepost",
        sa_relationship_kwargs={
         "cascade": "all, delete-orphan"
        }
        )
    # @model_validator(mode="after")
    # def setQuizDate_in_Utc(self)->Self:
    #     if isinstance(self.application_deadline,datetime):
            
    #         print("djnd",self.timezone)
    #         timezonee=pytz.timezone(self.timezone)
    #         timeaware=timezonee.localize(self.application_deadline)
    #         timezaware_2=timezonee.localize(self.quiz_date)
            
    #         self.application_deadline=timeaware.astimezone(pytz.utc)
    #         self.quiz_date=timezaware_2.astimezone(pytz.utc)
    #         return self
    
    # @model_validator(mode="after")
    # def  isoFormetTo_datetime(self)->Self:
    #             if isinstance(self.application_deadline, str):
    #                 try:  
    #                 #   print("self.utc_time", self.application_deadline)
    #                     self.application_deadline =datetime.fromisoformat(self.application_deadline)
    #                     self.quiz_date=datetime.fromisoformat(self.quiz_date)
    #                     return self
    #                 except ValueError as e:
    #                   raise ValueError(f"Invalid isoformat string: {self.utc_time}. Error: {str(e)}")

    
   
    

class JonApplicationBase_2(SQLModel):
        
    text:str      #  why u interested in this job
    resume_url: Optional[str]=Field(default="")
    expereriance :str 
    
    
class JonApplicationBase(SQLModel):
        
    text:str      #  why u interested in this job
    resume_url: Optional[str]=Field(default_factory=lambda : "")
    expereriance :str 
    # certifications :[]
    
class JobApplication(JonApplicationBase, table=True):
    id: Optional[int]= Field(default=None, primary_key=True)
    job_id: int = Field(foreign_key="jobposting.id", index=True)
    teacher_id: int = Field(index=True)  # Assuming teacher IDs are managed elsewhere
    teacher_username: str = Field(index=True)
    applied_at: datetime = Field(default_factory=lambda:datetime.now(pytz.utc)) 
    status: str = Field(default="Applied")  # E.g., "Applied", "Under Review", "Rejected"
    # resume_url: Optional[str] = None
    image_url: Optional[str] = Field(default_factory=lambda : "")
    havepost:Optional[JobPosting]=Relationship(
        back_populates="haveAppliers",
        )
        
    

    

    