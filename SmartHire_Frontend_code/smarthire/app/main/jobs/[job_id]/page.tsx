import { str } from '@/app/store/slices/slice'
import { combineSlices } from '@reduxjs/toolkit'
import React from 'react'
import ApplyPage from './components/jobapplyForm'

const page = async({params}:{params:Promise<{job_id:str}>}) => {
   
    const jobId_iS=(await params).job_id
    console.log(jobId_iS)
  
    return (
       <ApplyPage job_id={jobId_iS}/>
  )
}

export default page