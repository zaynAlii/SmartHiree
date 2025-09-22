import { int } from "@/app/store/slices/slice";

export type postData_Type = {
  Image_type: string;
  comment_count: null;
  created_at: string;
  id: number;
  likecount:int;
  pathIs: string;
  share: null;
  updated_at: string;
  userid: number;
  username: string;
};

export const PostData = async (ids: number[]) => {
  const postsDataIs: any[] = [];

  if (ids.length > 0) {
    const promises = ids.map(async (id: number) => {
      const postUrl: string = `http://localhost:8000/api/v1/posts/getpost/${id}`;
      
      try {
        const response = await fetch(postUrl, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (!response.ok) {
         const errorDetails = await response.json() as {detail:string};
         throw new Error(`HTTP error! Status: ${response.status} ${errorDetails.detail}`); 
        }
        const data = await response.json() as postData_Type;
        data.pathIs=`http://localhost:8000/${data.pathIs}`;
        
        return data;
      } catch (err) {
        console.log(err);
        return null;
      }
    });
    postsDataIs.push(...(await Promise.all(promises)));
  }
//   console.log(postsDataIs );
  return postsDataIs;
};
