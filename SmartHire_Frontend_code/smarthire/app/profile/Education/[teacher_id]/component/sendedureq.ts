import { Education_type, int } from "@/app/store/slices/slice";

export const sendEduData =async(edu:Education_type , teacher_id:int)=>{
  const urlIs=`http://localhost:8004/api/v1/profile/edu/${teacher_id}`
  try {
    const response = await fetch(urlIs, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(edu),
    });
    if (!response.ok) {
        
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    else{
        const data = await response.json() as Education_type & {id:int}
        // console.log(data)
        return data
    }
  } catch (error) {
    console.log((error as { message: string }).message);
    return (error as { message: string }).message
  }


}