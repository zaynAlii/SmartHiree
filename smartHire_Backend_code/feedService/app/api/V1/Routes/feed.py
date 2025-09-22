from fastapi  import APIRouter , HTTPException ,status
from app.api.deps import GET_TOKEN_DATA , GET_SESSION
from app.crud.UsersFeed import feedu

router=APIRouter()

@router.get("/getpostIds")
def GetPostIds(token:GET_TOKEN_DATA , session :GET_SESSION):
# def GetPostIds(session :GET_SESSION):
    try:
        # return token
        return  feedu.GetPostId_GivenUserId(user_id=token.id,session=session)
        # return  feedu.GetPostId_GivenUserId(user_id=45,session=session)
    

    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"{e}"
        )  from e
        