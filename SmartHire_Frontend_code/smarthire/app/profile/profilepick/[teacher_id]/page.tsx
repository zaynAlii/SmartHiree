import { int } from '@/app/store/slices/slice'
import React from 'react'
import ProfilePictureUpload from './component/pickcompo'

const page =async ({params}:{params:Promise<{teacher_id:int}>}) => {
    

    const teacher_idIs=(await params).teacher_id

    return (
    <>
       <ProfilePictureUpload teacher_id={teacher_idIs}/>
    
    </>    
  )
}

export default page