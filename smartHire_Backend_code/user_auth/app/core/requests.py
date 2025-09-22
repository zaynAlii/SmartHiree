from requests import post , get
from app.Models.userModel import emailData
from app.core.settings import settings
from fastapi import HTTPException


# def RegistrationAccountEmail(data:emailData):
#     jsonData=data.model_dump()
#     url=f"{settings.EMAIL_SERVER_URL}/newaccount/user"  
#     headers = {
#     'Content-Type': 'application/json',
#     }
    
#     response=post(url=url,json=jsonData , headers=headers)
#     if response.status_code==200:
#         return response
    
#     else :
#         raise Exception("Email Service is not working")

def RegistrationAccountEmail(data: emailData):
    # Convert `data` to JSON format
    # jsonData:dict[str,str] = data.model_dump()

    print(type(data))
    # Construct the URL for the email service
    url = f"{settings.EMAIL_SERVER_URL}/newaccount/user"

    # Define request headers
    headers = {
        'Content-Type': 'application/json',
    }

    try:
        # Make the POST request
        response = post(url=url, json=data, headers=headers)

        # Raise an error if the response status code indicates a failure
        response.raise_for_status()

        # Return the response object or its JSON content
        return response

    except HTTPException as http_err:
        # Handle specific HTTP errors
        raise Exception(f"HTTP error occurred while contacting email service: {http_err}") from http_err
    except Exception as err:
        # Handle general exceptions
        raise Exception(f"An error occurred while sending email: {err}") from err

def passwordRecoveryEmail(email:str):
    
   ...
   
   url=f"{settings.EMAIL_SERVER_URL}/api/v1/password/recovery"
   
   query_params = {
    "email": f"{email}"
    }
   
#    full_url = requests.Request('POST', url, params=query_params).prepare().url
   
   
   response=post(url,params=query_params)
   
   return response
   
   
   
   