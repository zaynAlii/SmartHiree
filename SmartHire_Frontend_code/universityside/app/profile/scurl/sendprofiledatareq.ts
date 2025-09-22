import { profile_type, str } from "@/app/store/slices/slice";
import { error } from "console";
import Cookies from "js-cookie";

export const sendProfiledataReq = async (data: profile_type) => {
  const UrlIs = "http://localhost:8006/api/v1/profile/create_uni";
  const token_is = Cookies.get("token");
  try {
    const response = await fetch(UrlIs, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token_is}`,
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
        const error=await response.json() as {detail:str};
        throw new Error(`Network response was not ok | The Error is ${error.detail}` );
    }
    else{
         const result=  await response.json()
         console.log(result)
         return result
    }
  } catch (eror) {
    console.log((eror as { message: str }).message);
    return (eror as { message: str }).message;
  }
};
