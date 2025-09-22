import { int } from '@/app/store/slices/slice'
import React from 'react'
import ProfilePictureUpload from './components/profilepick'

const page = async ({params}:{params:Promise<{uni_id:int}>}) => {
  
  const uni_id=(await params).uni_id
  
  return (
    <ProfilePictureUpload uni_id={uni_id}/>
  )
}

export default page