import { int, str } from '@/app/store/slices/slice'
import React from 'react'
import TopicPage from './components/questions'

const page = async({params}:{params:Promise<{topic_id:number[]}>}) => {
  
  const [quiz_id,topic_id]:number[]=(await params).topic_id
  
  return (
    <TopicPage  topicId_Is={topic_id} quizid_Is={quiz_id}/>
  )
}

export default page