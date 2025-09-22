import { str } from "@/app/store/slices/slice";

export const Getconversation=async(token:str,username:str)=>{
    const apiUrl: string = `http://localhost:8009/api/v1/chat/conversation/${username}`;
    try {
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          'Cache-Control': 'no-store',
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        const errorMessage= await response.json()  as {detail: string}
        throw new Error(errorMessage.detail);
        // throw new Error("Failed to fetch posts");
      }
      const data = await response.json();
  
      return data;
    } catch (error) {
      return (error as { message: string }).message;
      // console.error("Error fetching posts:", error);
    }
}