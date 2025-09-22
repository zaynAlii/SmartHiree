import { int, str } from "@/app/store/slices/slice";

export const sendCertofications = async (files: File[], teacher_id: int) => {
  const UrlIs = `http://localhost:8004/api/v1/profile/certification/${teacher_id}`;
  if (files.length > 0) {
    const formData = new FormData();
    files.forEach((file, index) => {
      formData.append(`fale`, file);
    });
    try {
        // // console.log(formData.keys())
        // for (const key of formData.keys()) {
        //     console.log(key)
        //     console.log(key,formData.getAll(key));
        // }
        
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
  }
};
