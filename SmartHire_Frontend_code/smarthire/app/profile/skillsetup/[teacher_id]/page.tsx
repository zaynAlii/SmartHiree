
// import { useState } from "react";
import { sendskillData } from "./component/sendskilldata";
import SkillSetupComponent from "./component/skill";

export default async function  SkillSetup({params}:{params:Promise<{teacher_id:number}>}) {
  

  const teacher_idIs=(await params).teacher_id
  console.log(teacher_idIs)
  

  return (
      <>
         <SkillSetupComponent teacher_id={teacher_idIs}/>
      
      </>
  );
}
