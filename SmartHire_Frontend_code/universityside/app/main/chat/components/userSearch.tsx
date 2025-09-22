"use client"

import React, { useEffect, useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { List, ListItem } from "@/components/ui/list";
import { Search, User } from "lucide-react";
import { int, str } from '@/app/store/slices/slice';
import Link from 'next/link';
import Cookies from 'js-cookie';

interface User {
  id: int;
  username: str;
}

export default function ChatLayout() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);

  useEffect(() => {
    // console.log("hello g kya hiva")
     const connectedUsers=async ()=>{
        const token =Cookies.get("token")!
        const response = await fetch(`http://localhost:8009/api/v1/chat/chat-users`,{
            method: "GET",
            headers: {
              'Cache-Control': 'no-store',
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
        })
        if (!response.ok) {
            const errorMessage= await response.json()  as {detail: string}
            console.log(errorMessage.detail, response.status)
        }
        else
        {
            const data = await response.json() as User[]
            setFilteredUsers(data)
        }
     }
     connectedUsers()
  },[])


  const handleSearch = async () => {
    const lowercasedTerm = searchTerm.toLowerCase();
    // console.log("lowercasedTerm",lowercasedTerm)

    

    // #fecth data

   const response = await fetch(`http://localhost:8009/api/v1/chat/users/${searchTerm}`)
    if (!response.ok) {
      const errorMessage= await response.json()  as {detail: string}
      console.log(errorMessage.detail , response.status)
      setFilteredUsers([])
    }
    else{
        const data = await response.json() as User[]
        console.log(data) 
        setFilteredUsers(
          data.filter(user => user.username.toLowerCase().includes(lowercasedTerm))
        );
    }
    

  };
//   console.log(filteredUsers)

  return (
    <div className="flex h-[92%]">
      {/* Search Users Section */}
      <Card className="bg-white shadow-lg h-full">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-800">Search Users</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col h-full">
            <div className="flex items-center gap-2 mb-4">
              <Input
                placeholder="Search by username"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 border-gray-300 focus:ring-2 focus:ring-blue-500"
              />
              <Button variant="default" className="flex items-center gap-1" onClick={handleSearch}>
                <Search className="w-4 h-4" /> 
              </Button>
            </div>
            <div className="overflow-y-auto flex-1 max-h-[400px] ">
              <ul className="divide-y divide-gray-200">
                { filteredUsers.length > 0  ?filteredUsers.map((user) => (
                 <Link href={`/main/chat/${user.username}/${user.id}`} key={user.id}>
                 <li
                    // key={user.id}
                    className="flex items-center gap-2 py-2 px-2 hover:bg-gray-100 cursor-pointer">
                    <User className="w-5 h-5 text-gray-600" />
                    <span className="text-gray-700">{user.username}</span>
                  </li>
                        </Link>
                )) : <h3 className='flex justify-center '><p className='text-sm'>Search user for chat</p> </h3> }
              </ul>
            </div>
          </CardContent>
        </Card>
      {/* <div className="w-1/3 border-r border-gray-300 p-4"> */}
        {/* <Card className="bg-white shadow-lg">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-gray-800">Search Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 mb-4">
              <Input
                placeholder="Search by username"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 border-gray-300 focus:ring-2 focus:ring-blue-500"
              />
              <Button variant="default" className="flex items-center gap-1" onClick={handleSearch}>
                <Search className="w-4 h-4" /> Search
              </Button>
            </div>

            <div className="overflow-y-auto flex-1">
            <ul className="divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                  <li
                  key={user}
                  className="flex items-center gap-2 py-2 px-2 hover:bg-gray-100 cursor-pointer">
                  <User className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-700">{user}</span>
                </li>
              ))}
            </ul>
              </div>
          </CardContent>
        </Card> */}
      {/* </div> */}

      {/* Chat Content Section */}
     
    </div>
  );
}

// import React, { useState } from "react";

// // interface UserSearchProps {
// //   onSelectUser: (username: string) => void;
// // }

// const UserSearch: React.FC = () => {
//   const [searchQuery, setSearchQuery] = useState("");
//   const [searchResults, setSearchResults] = useState<string[]>(["Bob", "Alice", "Charlie"]); // Mocked search results

//   const handleSearch = () => {
//     // In a real app, you would fetch this data from the backend.
//     const results = searchResults.filter((user) =>
//       user.toLowerCase().includes(searchQuery.toLowerCase())
//     );
//     setSearchResults(results);
//   };

//   return (
//     <div>
//       <h2>Search Users</h2>
//       <input
//         type="text"
//         placeholder="Search by username"
//         value={searchQuery}
//         onChange={(e) => setSearchQuery(e.target.value)}
//       />
//       <button onClick={handleSearch}>Search</button>
//       <ul>
//         {searchResults.map((user) => (
//           <li key={user}>
//             <button >{user}</button>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default UserSearch;
