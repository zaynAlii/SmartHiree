import { str } from '@/app/store/slices/slice'
import React from 'react'
import Quiz from './Components/quiz'
const page = async ({params}:{params:Promise<{quiz_id:str}>}) => {
    
    const quizId_Is=(await params).quiz_id
  
    return (

      <div style={{ display: 'flex', height: '100vh' }}>
      {/* Quiz Area */}
      <div style={{ width: '55%', padding: '20px' }}>
        {/* <h1>Quiz</h1> */}
        <Quiz quiz_id={quizId_Is}/>
      </div>

      {/* Camera Feed Area */}
      <div style={{ width: '45%', backgroundColor: '#f0f0f0' }}>
        <h2>Monitoring</h2>
        <img
          src="http://127.0.0.1:5000/"
          alt="Live Camera Feed"
          style={{ width: '100%', height: '100%' }}
        />
      </div>
    </div>

   
  )
}

export default page