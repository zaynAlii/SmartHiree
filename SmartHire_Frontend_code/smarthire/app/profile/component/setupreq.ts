import { ProfileFormData_type } from "../page";

export const sendProfiledata = async (
  data: ProfileFormData_type,
  token: string
) => {
  const url = "http://localhost:8004/api/v1/profile/setup";
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const result = (await response.json()) as { detail: string };
      throw new Error(
        ` the Error is ${result.detail}  ||  profile steup not completed successfuly`
      );
    }
    const result = await response.json();
    console.log(result);
    return result;
  } catch (error) {
    console.log((error as { message: string }).message);
    throw (error as { message: string }).message;
  }
};
