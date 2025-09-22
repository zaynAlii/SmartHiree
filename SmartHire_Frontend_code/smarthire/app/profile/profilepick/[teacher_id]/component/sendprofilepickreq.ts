import { int, str } from "@/app/store/slices/slice";
import { exec } from "child_process";

export const SendProfilePick = async (image_file: File, teacher_id: int) => {
  const UrlIs = `http://localhost:8004/api/v1/profile/pick/${teacher_id}`;

  try {
    const formData = new FormData();
    formData.append("fale", image_file);
    const response = await fetch(UrlIs, {
      method: "POST",
      body: formData,
    });
    if (!response.ok) {
      const eror = await response.json() as {detail:str};
      console.log(eror);
      throw new Error(`HTTP error! Status: ${response.status} ||  Error IS ${eror}`);
    } else {
      const data = await response.json();
      return data;
    }
  } catch (error) {
    console.log((error as { message: string }).message);
    return (error as { message: string }).message;
  }
};
