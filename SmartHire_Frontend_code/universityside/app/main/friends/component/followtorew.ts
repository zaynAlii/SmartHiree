import { int, str } from "@/app/store/slices/slice";
import Cookies from "js-cookie";

export const getIdbyUsername = async (username: str) => {
  const UrlIs = `http://localhost:8005/api/v1/relations/getuserbyname/${username}`;
  // const token= Cookies.get("token")
  const response = await fetch(UrlIs, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      //   'Authorization': `Bearer ${token}`
    },
  });
  if (!response.ok) {
    const result = (await response.json()) as { detail: string };

    return `HTTP error! Status: ${response.status}   |  The error is ${result.detail}`;
  } else {
    const result = (await response.json()) as {
      Actualuser_id: int;
      username: str;
    };
    console.log(result);
    return result;
  }

  //   .then(response => {
  //     if (!response.ok) {
  //       throw new Error(`HTTP error! Status: ${response.status}`);
  //     }
  //     return response.json();
  //   })
  //   .then(data => {
  //     console.log(data)
  //     return data
  //   })
  //   .catch(error => {
  //     console.error('Error:', error);
  //   });
};

export const followTouser = async (
  username: str,
  localtime: str,
  timezone: str,
  type:str
) => {
  if (type=="to"){
  const userdata: { Actualuser_id: int; username: str } | str =
    await getIdbyUsername(username);

  if (typeof userdata === "string") {
    console.log(`The error is ${userdata}`);
    return;
  } else { 
    console.log(userdata.Actualuser_id);
    const UrlIs = `http://localhost:8005/api/v1/relations/followto/${userdata.Actualuser_id}`;
    const token = Cookies.get("token");
    try {
      const response = await fetch(UrlIs, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify({
          localTime: localtime,
          timezone: timezone,
        }),
      });
      if (!response.ok) {
        const result = (await response.json()) as { detail: string };

        throw new Error(
          `HTTP error! Status: ${response.status}   |  The error is ${result.detail}`
        );
      } else {
        const result = await response.json();
        console.log(result);
        return result;
      }
    } catch (error) {
      console.log((error as { message: string }).message);
      return (error as { message: string }).message;
    }
  }
}
else if (type=="back")
{
  console.log("back")
  const userdata: { Actualuser_id: int; username: str } | str =
  await getIdbyUsername(username);

if (typeof userdata === "string") {
  console.log(`The error is ${userdata}`);
  return;
} else { 
  console.log(userdata.Actualuser_id);
  const UrlIs = `http://localhost:8005/api/v1/relations/followback/${userdata.Actualuser_id}`;
  const token = Cookies.get("token");
  try {
    const response = await fetch(UrlIs, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify({
        localTime: localtime,
        timezone: timezone,
      }),
    });
    if (!response.ok) {
      const result = (await response.json()) as { detail: string };

      throw new Error(
        `HTTP error! Status: ${response.status}   |  The error is ${result.detail}`
      );
    } else {
      const result = await response.json();
      console.log(result);
      return result;
    }
  } catch (error) {
    console.log((error as { message: string }).message);
    return (error as { message: string }).message;
  }
}
}
};
