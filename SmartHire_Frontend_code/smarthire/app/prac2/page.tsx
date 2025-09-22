import React from 'react'
import QuizPage from './components/time'
// import QuizPage from '../prac/page'

const page = () => {
  return (
    <>
    
    <QuizPage quizStartTimeString={'10:00 PM'} timeLimitString={'1 hour 50 minutes'}  />
    </>
  )
}

export default page