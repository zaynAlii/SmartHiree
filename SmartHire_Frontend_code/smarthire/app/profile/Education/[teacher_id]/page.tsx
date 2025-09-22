import React from 'react'
import Educomponent from './component/educomponent'

const page = async ({params}:{params:Promise<{teacher_id:number}>}) => {
   
    const teacher_idIs=(await params).teacher_id
   console.log(teacher_idIs)
    return (
         <Educomponent teacher_id={teacher_idIs}/>
  )
}

export default page