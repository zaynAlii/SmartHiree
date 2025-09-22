import { int, str } from "@/app/store/slices/slice";

export const sendQuizBaseReq = async (data: any) => {
    try {
        const response = await fetch("http://localhost:8008/api/v1/quiz",{
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(data)
        })
        if (!response.ok) {
            const result = await response.json() as {detail:string};
            throw new Error(result.detail || 'Failed to create post');
        } 
        else{
            const result = await response.json();
            console.log(result)
            return result
        }
     }
catch(error){
      console.log((error as {message:string}).message)
      return (error as {message:string}).message
}
}



export const  ExexuteQUIZ=async (id:int)=>{
    try {
        const response = await fetch(`http://localhost:8008/api/v1/quiz/execute/${id}`,{
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
        })
        if (!response.ok) {
            const result = await response.json() as {detail:string};
            throw new Error(result.detail || 'Failed to create post');
        }
        else{
            const result = await response.json() as {success :str};
            console.log(result)
            return result
        }
     }
catch(error){
      console.log((error as {message:string}).message)
      return (error as {message:string}).message
}
}