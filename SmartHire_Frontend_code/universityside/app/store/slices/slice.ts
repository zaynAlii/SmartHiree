import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { postData_Type } from "@/app/main/postjob/component/fetchpostData";
export type int = number;
export type str = string;

export type Feed = number[];

export type profile_type = {
  emails?: string;
  contact_number?: int;
  description?: string;
  website?: string;
  departments?: string[];
  logo_url?: string;
  verified?: boolean;
  linkedin_url?: string;
  facebook_url?: string;
  instagram_url?: string;
};
export interface QuizData {
  quizBase: {
    quiz_title: string;
    difficulty_level: string;
    random_flag: boolean;
    job_id: number;
    id:int
    quizDate:str,
    time_limit:str
    // settings: { 
    //   quiz_id: int; instructions: str; time_limit: int; start_time: str; end_time: str; quiz_key: str
    //  }[];
  }[];
  topics: {quiz_id:int, id:int, title: string; description: str }[];
  QuestionsBank: {
    id: int;
    question_text: str;
    is_verified: boolean;
    points: int;
    topic_id: int;
    difficulty: str;
    question_type: str;
    mcq_options: {
      id:int
      option_text: str;
      is_correct: boolean;
    }[];
  }[];
  
}
export interface User {
  id: number;
  username: string;
  feed: Feed;
  postData: postData_Type[];
  profile: profile_type;
  quiz: QuizData
  // profile: profile_type;

  //   followers: number[]
  //   following: number[]
}


// export type Quiz 
//   quizData: QuizData;

const initialState: User = {
  id: 0,
  username: "",
  feed: [],
  postData: [],
  profile: {
    emails: "",
    contact_number: 0,
    description: "",
    website: "",
    departments: [],
    logo_url: "",
    verified: false,
    linkedin_url: "",
    facebook_url: "",
    instagram_url: "",
  },
  quiz:{
    quizBase: [],
    topics:[],
    QuestionsBank: [],
    // quizSettings: []
}
}

export const UserInfo = createSlice({
  name: "user_data",
  initialState,
  reducers: {
    setNameAndId: (
      state,
      { payload }: { payload: { id: number; username: string } }
    ) => {
      state.username = payload.username;
      state.id = payload.id;
    },
    setFeed: (state, { payload }: { payload: { feed: number[] } }) => {
      state.feed = payload.feed;
    },
    setPostData: (state, { payload }: { payload: { postdataArray: postData_Type[] } }) => {
      state.postData = payload.postdataArray;
    },
    setProfile: (
      state,
      { payload }: { payload: { profile: profile_type } }
    ) => {
      state.profile = { ...state.profile, ...payload.profile };
    },
    setQuizData:(state,{payload}:{payload:any})=>{
      state.quiz = {...state.quiz,...payload}
    }
  },
});

// Action creators are generated for each case reducer function
// export const { increment, decrement, incrementByAmount } = counterSlice.actions;

export const {
  setNameAndId,
  setFeed,
  setProfile,
  setQuizData,
  setPostData,
  // setprofiledata,
  // setSkillset,
  // setEducation,
} = UserInfo.actions;
export default UserInfo.reducer;
