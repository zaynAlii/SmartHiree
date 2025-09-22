import Cookies from "js-cookie";

export const getAppliedJobs = async () => {
  const UrlIs = `http://localhost:8007/api/v1/jobposting/getalljobsofuser/comp`;
  const token = Cookies.get("token");

  try {
    const response = await fetch(UrlIs, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    if (!response.ok) {
      const errorIs = (await response.json()) as { detail: string };
      throw new Error(`Failed to fetch data The Error is ${errorIs}`);
    } else {
      const data = await response.json();
      console.log("data",data);
      return data;
    }
  } catch (error) {
    console.log((error as { message: string }).message);
    return   (error as { message: string }).message
}
};
