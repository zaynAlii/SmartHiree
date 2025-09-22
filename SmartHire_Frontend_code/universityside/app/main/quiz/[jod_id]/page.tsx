import { int } from '@/app/store/slices/slice'
import React from 'react'
import CreateQuiz from  './component/createQuiz'
import QuizDetails from './component/openquiz'
const page = async ({params}:{params:Promise<{jod_id:int}>}) => {
    
    const jobId_Is=(await params).jod_id

    return (
    <div>
        <CreateQuiz job_id={jobId_Is}/>
         
        <QuizDetails job_id={jobId_Is}/>

    </div>
  )
}

export default page