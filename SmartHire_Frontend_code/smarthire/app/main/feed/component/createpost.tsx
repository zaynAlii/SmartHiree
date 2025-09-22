"use client";
import React, { useState, useEffect } from "react";
import { fetchPostsid } from "./fetchPost";
import Cookies from "js-cookie";
import { useAppDispatch } from "@/app/store/hooks";
import { useAppSelector } from "@/app/store/hooks";
import { int, setFeed, str } from "@/app/store/slices/slice";
import { PostData } from "./fetchpostData";
import { postData_Type } from "./fetchpostData";
import { setPostData } from "../../../store/slices/slice";
import Image from "next/image";
const PostCreati = () => {
  const [postids, setpostIds] = useState<number[]>([]);
  const [postDatastate, setPostDatastate] = useState<postData_Type[]>([]);
  const [postlikess,setlike]=useState<int>(0)
  const dispatch = useAppDispatch();
  const userObj = useAppSelector((state) => state.userData_Obj);
  // console.log(userObj)
  const ActualUsername=Cookies.get("username")!
  useEffect(() => {
    async function fetchData() {
      const token: string = Cookies.get("token")!;
      const idsAre:number[] = await fetchPostsid(token);
      setpostIds(idsAre);
      // console.log(`idesAre ${idsAre}`);
      dispatch(setFeed({ feed: postids }));
      if (idsAre && idsAre.length > 0) {
        console.log(idsAre)
        const postDataIs = await PostData(idsAre);
        setPostDatastate(postDataIs);
        dispatch(setPostData({ postDataArray: postDataIs }));
      }
    }
    console.log("hello in useeffect")
    fetchData();
  }, [])

  const postLike =async (post_id: number, likedBy: str, like_status: boolean) => {
    const token: string = Cookies.get("token")!;
    const UrlIs = `http://localhost:8001/api/v1/likes/liked`;
    try {
      const response = await fetch(UrlIs, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          post_id,
          likedBy,
          like_status ,
        }),
      });
       // post_id:int
                  // likedBy:str
                  // like_status:bool
      if (!response.ok) {
        const result = (await response.json()) as { detail: string };
        throw new Error(
          `HTTP error! Status: ${response.status}   |  The error is ${result.detail}`
        );
      } else {
        const result = await response.json();
        console.log(result);
        return result;
      }
    } catch (error) {
      console.log((error as { message: string }).message);
      return (error as { message: string }).message;
    }
  }

  
  // console.log(userObj.post_data)
  if (postids.length > 0) {
    // console.log("postDatata",postDatastate)
    // console.log("postids" ,postDatastate[0]?.pathIs);
    // console.log("postids" ,typeof(postDatastate[0]?.pathIs));

    // console.log(`postids ${typeof(postDatastate[0].pathIs)}`);
    return (
      <>

        <div className="h-[500px] w-[50%] overflow-y-scroll space-y-4 hide-scrollbar">
          {postDatastate.map((post) => (
            <div key={post.id} className="bg-white p-4 rounded shadow-sm">
              {/* User Info */}
              <div className="flex items-center mb-3">
                <Image
                  src={post.pathIs}
                  alt={post.username}
                  className="w-10 h-10 rounded-full mr-3"
                  width={500}
                  height={500}
                />
                <div>
                  <p className="font-semibold">{post.username}</p>
                  <p className="text-sm text-gray-500">
                    {"teacher"} • {post.created_at}
                  </p>
                </div>
              </div>
              {/* Post Content */}
              <p className="text-gray-700 mb-3">
                {/* {"hello world i am busy right now heheheh"} */}
              </p>
              {post.pathIs && (
                <Image
                  src={post.pathIs}
                  alt="Post"
                  className="w-full h-48 object-cover rounded mb-3"
                  width={500}
                  height={500}
                />
              )}
              {/* Actions */}
              <div className="flex gap-7 text-gray-500 text-sm">
                <button onClick={() => {
                  // postLike(post.id,ActualUsername,true)
                  setPostDatastate((prevPosts) =>
                    prevPosts.map((prevPost) =>
                      prevPost.id === post.id
                        ? { ...prevPost, likecount: (prevPost.likecount ?? 0) + 1 }
                        : prevPost
                    )
                  )
                  
                 
                }} 
                className="hover:text-blue-500"> 

                  Likes {postlikess ? postlikess : post.likecount }   
                </button>
                <button className="hover:text-blue-500">
                  Comment {post.comment_count}
                </button>
                {/* <button className="hover:text-blue-500">Share</button> */}
              </div>
            </div>
          ))}
        </div>
        ;
      </>
    );
  }

 else{ return (
    // <div>hello</div>
    // app/usersPost/images/bskr/f7ff0dd0-e4d6-4c4c-9b34-0c9b9da035bd.png
    <div className="space-y-4 min-h-screen  ">
      <h3 className="mx-auto w-[70%] mt-20 text-sm ">Sir you don't have any post Data  please follow other users or post your own post data </h3>
    {/* {[1, 2, 3,4,5].map((_, index) => (
      <div
        key={index}
        className="bg-white p-4 rounded shadow animate-pulse"
      >
        <div className="h-6 bg-gray-300 rounded w-1/3 mb-4"></div>
        <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
        <div className="h-4 bg-gray-300 rounded w-5/6 mb-2"></div>
        <div className="h-4 bg-gray-300 rounded w-4/6 mb-2"></div>
        <div className="h-4 bg-gray-300 rounded w-3/6 mb-2"></div>
      </div>
    ))} */}
  </div>
  );
};
}

export default PostCreati;
