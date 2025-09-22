import { str } from "@/app/store/slices/slice";

export const sendjobpostdata = async (token: string, postData: any,timezone:str) => {
    

    const Datasend={...postData , quiz_duration:Number(postData.quiz_duration)}
    console.log(Datasend)
    const url ='http://localhost:8007/api/v1/jobposting/create_job';
    // url.searchParams.append('timezone', timezone);
    // url.searchParams.append('localTime', localTime);
    console.log("postatais ",postData)
    postData.timezone = timezone;
    console.log(token)
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(postData),
      });
  
      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.detail || 'Failed to create post');
      }
  
      const result = await response.json();
      return result;
    } catch (error) {
      console.error('Error creating post:', error);
      throw error;
    }
  };