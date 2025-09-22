from fastapi import FastAPI , HTTPException , Query , Depends ,status  ,Path
from typing import Optional , Union
# from fastapi.routing import APIRoute
from fastapi import APIRouter 
from quizengine.models.quiz_models import Quiz , QuizCreate , QuizUpdate , QuizsubbmitedBase , Quizshowntouser
from quizengine.api.deps import DbDependency
from    quizengine.core.loggerconfig import loggerconfigu
from quizengine.crud.quiz_crud import quizEngine
from quizengine.api.deps import GET_TOKEN_DATA , TokenPayload


router=APIRouter()

logger= loggerconfigu(__name__)


@router.post("",)
def create_quiz(quiz:QuizCreate ,db:DbDependency):
    """
    Create a new Quiz

    Args:
        quiz (QuizCreate): Quiz to be created

    Returns:
        QuizReadWithQuizTopics: The created Quiz and QuizTopics Included

    Raises:
        HTTPException: Error in creating Quiz
    """
    
    logger.info(f"Creating Quiz : , {__name__},{ quiz} ")
    try:
        print(quiz)
        
        gen_quiz=quizEngine.createQuiz(quiz=quiz , db=db)
        # gen_quiz=quizEngine.Quizs(quiz_id=2,db=db)
        return gen_quiz
        ...
    
    except HTTPException as http_err:
        logger.error(f"create_new_quiz Error: {http_err}")
        raise http_err
    
    except Exception as err:
        logger.error(f"create_new_quiz Error: {err}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Error in creating Quiz"
        )
        
        


@router.get("/allbyjobid")
def getquizesByjobid(db:DbDependency, job_id:Optional[int]=Query()):
    """
    Get_All_Quizzes_By_Job_ID

    Args:
        job_id (int): ID of the Job

    Returns:
        List[Quiz]: List of Quizzes

    Raises:
        HTTPException: Error in getting Quizzes
    """

    logger.info(f"Getting All Quizzes By Job ID: {job_id}, {__name__}")
    try:
        gen_quiz=quizEngine.getQuizesByJobId(job_id=job_id, db=db)
        return gen_quiz

    except HTTPException as httpErr:
        logger.error(f"getquizesByjobid Error: {httpErr}")
        raise httpErr

    except Exception as err:
        logger.error(f"getquizesByjobid Error: {err}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Error in getting Quizzes"
        )        

@router.get("/{quizId}")
def getQuizById(quizId:int , db:DbDependency):
    """
    Get_Quiz_by_ID

    Args:
        quizId (int): ID of the Quiz

    Returns:
        Quiz: The requested QuizwithTopicAndQuestions

    Raises:
        HTTPException: Error in getting Quiz
    """

    logger.info(f"Getting Quiz by ID: {quizId}, {__name__}")
    try:
        gen_quiz=quizEngine.GetQuizByIds(quiz_id=quizId, db=db)
        return gen_quiz

    except HTTPException as httpErr:
        logger.error(f"getQuizById Error: {httpErr}")
        raise httpErr

    except Exception as err:
        logger.error(f"getQuizById Error: {err}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Error in getting Quiz"
        )
    
    
@router.get("/getquizwithdata/{quizId}")
def getQuizWithQuestions(quizId:int, db:DbDependency):
    """
    Get_Quiz_with_Questions_by_ID

    Args:
        quizId (int): ID of the Quiz

    Returns:
        Quiz: The requested Quiz with Questions

    Raises:
        HTTPException: Error in getting Quiz with Questions
    """

    logger.info(f"Getting Quiz with Questions by ID: {quizId}, {__name__}")
    try:
        gen_quiz=quizEngine.GetQuizWithQuestions(quizId=quizId, db=db)
        return gen_quiz

    except HTTPException as httpErr:
        logger.error(f"getQuizWithQuestions Error: {httpErr}")
        raise httpErr

    except Exception as err:
        logger.error(f"getQuizWithQuestions Error: {err}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Error in getting Quiz with Questions"
        )    
    
    
@router.patch("/update/{quizId}")
def updateExistingQuiz(quizId:int,UpdatingData:QuizUpdate ,db:DbDependency):
        """
          Partially_Update_Existing_Quiz
        
        
        Args:
            quizId (int): ID of the Quiz to be updated
            UpdatingData (QuizUpdate): Updated Quiz Data
            db (DbDependency): Database Dependency
        
        Returns:
                Quiz: The updated Quiz
        
        Raises:
                    HTTPException: Error in updating Quiz
        """
        
        logger.info(f"Updating Quiz Data : , {__name__}, Quiz_id: {quizId}, Data : {UpdatingData}")
        try:
             
              UpdatedQuiz=quizEngine.UpdateQuiz(
                 quiz_id=quizId, updating_data=UpdatingData, db=db)
                
            
        
        except HTTPException : 
            logger.error("Eror")
            raise
            ...
        except Exception as e:
            logger.error(f"Quiz UpdATE Error :  {e}") 
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST, detail="Error in updating Quiz"
            )
            
                
@router.get("/topic/{quizId}")
def getQuizTopics(quizId:int, db:DbDependency):
    """
    Get_Quiz_Topics_by_ID

    Args:
        quizId (int): ID of the Quiz

    Returns:
        List[QuizTopic]: List of Quiz Topics

    Raises:
        HTTPException: Error in getting Quiz Topics
    """

    logger.info(f"Getting Quiz Topics by ID: {quizId}, {__name__}")
    try:
        gen_quiz=quizEngine.gettopicofQuiz(quizid=quizId, db=db)
        return gen_quiz

    except HTTPException as httpErr:
        logger.error(f"getQuizTopics Error: {httpErr}")
        raise httpErr

    except Exception as err:
        logger.error(f"getQuizTopics Error: {err}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Error in getting Quiz Topics"
        )                
                

@router.delete("/{quidId}")
def DleteQuizById(quidId:int , db:DbDependency)  :
    
    if quidId:
        logger.info(f"Deleting existing Quiz: {__name__}, quiz_id: {quidId}")
        try:
            quiz_del=quizEngine.deleteQuiz(quiz_id=quidId,db=db)
            return quiz_del
        except HTTPException as http_err:
            logger.error(f"delete_existing_quiz Error: {http_err}")
            raise http_err
        except Exception as err:
            logger.error(f"delete_existing_quiz Error: {err}")
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND, detail="Quiz not found"
            )
    
    
@router.post("/execute/{quizId}")
def ExecuteQuiz(quizId:int, db:DbDependency):
    """
    Execute_Quiz

    Args:
        quizId (int): ID of the Quiz

    Returns:
        Quiz: The executed Quiz

    Raises:
        HTTPException: Error in executing Quiz
    """

    logger.info(f"Executing Quiz: {quizId}, {__name__}")
    try:
        gen_quiz=quizEngine.executeQuiz(quiz_id=quizId, db=db)
        return gen_quiz

    except HTTPException as httpErr:
        logger.error(f"ExecuteQuiz Error: {httpErr}")
        raise httpErr

    except Exception as err:
        logger.error(f"ExecuteQuiz Error: {err}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Error in executing Quiz"
        )    



@router.get("/quizes/get")
def GettAll_Quiz(db:DbDependency):
    """
    Get_All_Quizzes

    Returns:
        List[Quiz]: List of Quizzes

    Raises:
        HTTPException: Error in getting Quizzes
    """

    logger.info(f"Getting All Quizzes: {__name__}")
    try:
        gen_quiz=quizEngine.getallQuiz(db=db)
        return gen_quiz

    except HTTPException as httpErr:
        logger.error(f"GettAll_Quiz Error: {httpErr}")
        raise httpErr

    except Exception as err:
        logger.error(f"GettAll_Quiz Error: {err}")
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST, detail="Error in getting Quizzes"
        )        
        
    
          
        
        





@router.post("/submittedQuiz/{quiz_id}")
def quizSubmissionofusers(*, quiz_id:int,user:GET_TOKEN_DATA , data:QuizsubbmitedBase , db:DbDependency):
# def quizSubmissionofusers(*,user:GET_TOKEN_DATA  , db:DbDependency):
    try:
        ...
        # print(user)
        if user.id:
            # print("Hello")
           return  quizEngine.quizSubmissionquiz( user=user,quizId=quiz_id ,data=data, db=db)
            # return {"message":"Quiz Submitted Successfully"}
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e),

        ) from e            
        


# if user have applied for job  and if job have quiz  and is_excute= True then quiz will be shown to  user 
@router.post("/showquiztouser")
def getquizbyuser(*, data:Quizshowntouser, db:DbDependency):
    try:
        
            return quizEngine.getquizbyuser(data=data, session=db)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e),

        ) from e           
        
        
@router.post("/showgrades")
def getquizbyuser(*, user=GET_TOKEN_DATA, db:DbDependency):
    try:

            return quizEngine.showgradingtouser(user=user, session=db)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e),

        ) from e  
        
@router.get("/showgradestouni")              
def showGradetoUni(data:Quizshowntouser,db:DbDependency):
    try:
        return quizEngine.showgradingtouni(data=data, session=db)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(e),

        ) from e

@router.get("/showinggrades/{job_id}/{teacher_id}")
def getGradesOfUser(*,job_id:int=Path() , teacher_id:int=Path() , session:DbDependency):
    try:        
        ...
        return quizEngine.getGradesOfUser(teacher_id=teacher_id,job_id=job_id, session=session)
    except HTTPException as e:
        raise HTTPException (
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(e.detail),
        ) from e
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e),
        ) from e            
        


        
        
    
            
        
   
   


