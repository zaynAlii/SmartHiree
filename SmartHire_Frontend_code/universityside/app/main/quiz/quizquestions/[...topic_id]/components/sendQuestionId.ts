import { int, str } from "@/app/store/slices/slice";

export const sendQuestionData = async (data: any , quiz_id:int) => {


    // const newData=data.map((item:any)=> ( {...item,topic_id:Number(item.topic_id)}))
     

    
    // console.log(data)
    try {
        const response = await fetch(`http://localhost:8008/api/v1/question/create/${quiz_id}`,{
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