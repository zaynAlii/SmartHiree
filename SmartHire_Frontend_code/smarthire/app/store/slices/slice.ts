import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { postData_Type } from "@/app/main/feed/component/fetchpostData";

export type int = number;
export type str = string;

export type Feed = number[];





export type profile_type = {
  id: number;
  username?: string;
  email?: string;
  bio?: string;
  years_of_experience?: number;
  subjects_of_interest?: string;
  location?: string;
  date_of_birth?: string;
  followers_count?: number;
  institutes_followed_count?: number;
  applied_tests_count?: number;
  profile_picture_url?: string;
};
export type Education_type = {
  university: str; //# e.g., "University of California"
  degree: str; //# e.g., "Bachelor's in Education"
  graduation_year: int;
};

export type skillsSet_type = {
  id: int;
  name: str;
};

export type jobformData_type = {
  job_id:str
  text: str;
  resume_url: str;
  expereriance: str;
  // file:File | null
}
export interface User {
  id: number;
  username: string;
  feed: Feed;
  post_data: postData_Type[];
  profile: profile_type;
  skillsSet: skillsSet_type[];
  education:Education_type;
  jobformData:jobformData_type
  //   followers: number[]
  //   following: number[]
}

const initialState: User = {
  id: 0,
  username: "",
  feed: [],
  post_data: [],
  profile: {
    id: 0,
    username: "",
    email: "",
    bio: "",
    years_of_experience: 0,
    subjects_of_interest: "",
    location: "",
    date_of_birth: "",
    followers_count: 0,
    institutes_followed_count: 0,
    applied_tests_count: 0,
    profile_picture_url: "",
  },
  skillsSet: [],
  education: {
    university: "",
    degree: "",
    graduation_year: 0,
  },
  jobformData:{
    job_id:"",
    text: "",
    resume_url: "",
    expereriance: "",
    // file:null
  }
};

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
    setPostData: (
      state,
      { payload }: { payload: { postDataArray: postData_Type[] } }
    ) => {
      state.post_data = payload.postDataArray;
    },
    setprofiledata: (
      state,
      { payload }: { payload: { profile: profile_type } }
    ) => {
      state.profile = payload.profile;
    },
    setSkillset: (
      state,
      { payload }: { payload: { skillsSet: skillsSet_type[] } }
    ) => {
      state.skillsSet = payload.skillsSet;
    },
    setEducation: (
      state,
      { payload }: { payload: { education: Education_type } }
    ) => {
      state.education = payload.education;
    },
    setjobFormData:(state,{payload}:{payload:{formDataIs:any}})=>{
      state.jobformData=  {...state.jobformData , ...payload.formDataIs} 
    }
  },
});

// Action creators are generated for each case reducer function
// export const { increment, decrement, incrementByAmount } = counterSlice.actions;

export const {
  setNameAndId,
  setFeed,
  setPostData,
  setprofiledata,
  setSkillset,
  setEducation,
  setjobFormData
} = UserInfo.actions;
export default UserInfo.reducer;
