import { str } from "@/app/store/slices/slice";
import Cookies from "js-cookie";

export const getDpIs = async () => {
  const URLIs = `http://localhost:8004/api/v1/profile/me`;
  const token = Cookies.get("token");
  try {
    const response = await fetch(URLIs, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    if (!response.ok) {
        const error = await response.json() as {detail:str};
        console.log(error);
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
    else{
        const data = await response.json() as {profile_picture_url:string };
        console.log(data.profile_picture_url)
        return data
    }
  } catch (error) {
    console.log((error as { message: string }).message)
    return (error as { message: string }).message
  }
};
