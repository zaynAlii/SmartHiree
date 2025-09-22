import { int, str } from "@/app/store/slices/slice"
import Cookies from "js-cookie";
import axios from "axios";
export const sendBodyDataofjobapplier=async(job_id:str, data:any)=>{

    // const newdata=data.resume_url="hehehe"
    
    const UrlIs = `http://localhost:8007/api/v1/jobposting/appliedtojob/${job_id}`
    console.log("data",data)
    const CookiesIs=Cookies.get("token")
    try{
       const response = await fetch(UrlIs, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${CookiesIs}`,
                'Content-Type': 'application/json',

            },
            body: JSON.stringify(data),
        });
        if (!response.ok) {
            const errorIs= await response.json() as {detail:string};
            throw new Error(`Failed to fetch data The Error is ${errorIs}`  );
        }
        else{
            const data = await response.json();            
            console.log(data);
            return data;
        }
    }
    catch(error){
        console.log((error as {message:string}).message);
        return (error as {message:string}).message;
    }

}


export const sendpickofUser=async (id :int ,file:File )=>{
  
       const UrlIs = `http://localhost:8007/api/v1/jobposting/appliedtojob/image/${id}`
      
      const formData = new FormData();
        formData.append("image_file", file);
        try {
        //   const {data}:{data:{success:str}} = await axios.post(UrlIs, formData, {
          const {data:{success}}:{data:{success:str}} = await axios.post(UrlIs, formData, {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          });
          console.log("Photo uploaded successfully:", success);
          return success
        } catch (error) {
          console.error("Error uploading photo:", error);
          return `"error :  ${error}`
        }
  
}