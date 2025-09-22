import React from 'react'
import ProfileUser from './component/Profile'

const page = async ({params}:{params:Promise<{user_id:string}>}) => {
  
  const username =(await params).user_id

  return (
    <>
        <ProfileUser username={username}/>
          
    </>
  )
}

export default page