export const sendskillData = async (
  skillArray: string[],
  teacher_id: number
) => {
  const Urlis = `http://localhost:8004/api/v1/profile/skills/${teacher_id}`;
  try {
    const response = await fetch(Urlis, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name: skillArray }),
    });
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    else{
        const data = await response.json() as ({id:number , name:string}[]);
        console.log(data)
        return data
    }
  } catch (error) {
    console.log((error as { message: string }).message);
    return (error as {message:string}).message
  }
};
