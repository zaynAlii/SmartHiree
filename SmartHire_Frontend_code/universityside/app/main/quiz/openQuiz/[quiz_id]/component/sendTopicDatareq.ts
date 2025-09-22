import { str } from "@/app/store/slices/slice";

export const sendTopicData = async (data: any) => {
  const urlIs: str = `http://localhost:8008/api/v1/topic/create`;

  try {
    const response = await fetch(urlIs, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const result = (await response.json()) as { detail: string };
      throw new Error(result.detail || "Failed to create post");
    } else {
      const result = await response.json();
      console.log(result);
      return result;
    }
  } catch (error) {
    console.log((error as { message: string }).message);
    return (error as { message: string }).message;
  }
};
