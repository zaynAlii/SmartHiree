import { int } from '@/app/store/slices/slice'
import React from 'react'
import CertificationsComp from './component/certificationCompo'

const page =async ({params}:{params:Promise<{teacher_id:int}>}) => {
    
    const teacher_idIs=(await params).teacher_id
    console.log(teacher_idIs)
  
    return (
      <>
         <CertificationsComp teacher_id={teacher_idIs}/>
      </>
  )
}

export default page