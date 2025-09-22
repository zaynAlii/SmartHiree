import Cookies from "js-cookie";

export const getUniversitysData = async () => {
  const token = Cookies.get("token");
  try {
    // const response = await fetch("http://localhost:8006/profile/limited/except/me",
    const response = await fetch(`http://localhost:8006/api/v1/profile/limited/except/me`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
      }
    );
    if (!response.ok) {
      const error = (await response.json()) as { detail: string };
      throw new Error(`something went wrong ${error.detail}`);
    } else {
      const data = await response.json();
      console.log("uni data is ",data);
      return data;
    }
  } catch (error) {
    console.log((error as { message: string }).message);
    return (error as { message: string }).message;
  }
};
