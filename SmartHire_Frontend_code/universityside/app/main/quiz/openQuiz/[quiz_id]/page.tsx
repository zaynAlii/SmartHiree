import { int } from '@/app/store/slices/slice'
import React from 'react'
import QuizPage from './component/openedQuiz'

const page = async({params}:{params:Promise<{quiz_id:int}>}) => {
  
  const quiz_idIs:int=(await params).quiz_id
  
  return (
    <QuizPage quiz_id={quiz_idIs} />
  )
}

export default page