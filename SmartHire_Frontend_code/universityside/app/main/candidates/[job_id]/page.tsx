// "use client"

import { str } from '@/app/store/slices/slice'
// import React , {useState , useEffect} from 'react'
import Showcandidates from './component/showcandidates'

const page = async({params}:{params:Promise<{job_id:str}>}) => {
  const Job_id = (await params).job_id
 
    
    return (
     
        <Showcandidates  jobId={Job_id}/>
  )
}

export default page