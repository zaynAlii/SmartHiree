"use client";
import { int, str } from "@/app/store/slices/slice";
import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";
import { createWebSocket } from "../utils/websocket";

interface MessagesUser {
  content: str;
  id: int;
  receiver_id: int;
  sender_id: int;
}

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Getconversation } from "./fecthConversation";

const ChatWindowHai = ({ usernam, id }: { usernam: str; id: str }) => {
  const username = decodeURIComponent(usernam)
  // console.log("name",usernam)
  // console.log("ac",username)
  const [messages, setMessages] = useState<MessagesUser[]>([]);
  const [newMessage, setNewMessage] = useState("");
//   const reciever_ID=messages[0]?.receiver_id
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [realmessage,setreallmessage]=useState<{sender:str , text:str}[]>([])

  
  
  useEffect(() => {
    const ActualUser=Cookies.get("username")!
    console.log(ActualUser)
    // Connect to WebSocket when component mounts
    const ws = new WebSocket(`ws://localhost:8009/api/v1/chat/ws/${ActualUser}`);
    setWs(ws);

    // Handle incoming messages
    ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.content) {
            setMessages((prev) => [...prev, data]);
            // setreallmessage((prev) => [...prev, { sender: data.from, text: data.message }]);
        } else if (data.error) {
            console.log(data.error);
        }
    };

    // Handle connection close
    ws.onclose = () => {
        console.log("WebSocket connection closed");
    };

    // Handle errors
    ws.onerror = (event) => {
        console.log("WebSocket error:", event);
    };
    
    return () => {
        // Clean up when component unmounts
        // if (ws) {
            ws.close();
        // }
    };
},[]);
console.log(realmessage)
  useEffect(()=>{
    const conversation = async () => {
        const token = Cookies.get("token")!;
        const result = await Getconversation(token, username);
        if (typeof result === "string") {
          console.log("sorry sir there is an error plz try again ", result);
        } else {
          // console.log("followed successfully ", result);
          setMessages(result);
        }
      };
  
      conversation();
  },[])
    //  console.log(messages  ,id )

    // const handleSendMessage = () => {
    //     if (!ws || ws.readyState !== WebSocket.OPEN) {
    //         console.log("WebSocket connection is not open");
    //         return;
    //     }

    //     const message = {
    //         to: username,
    //         message: newMessage
    //     };

    //     ws.send(JSON.stringify(message));
    //     setMessages((prev) => [...prev, { content: newMessage, id: 0, receiver_id: parseInt(id), sender_id: 0 }]);
    //     setNewMessage("");
    // };

    const handleSendMessage = () => {
      if (!ws || ws.readyState !== WebSocket.OPEN) {
        console.log("WebSocket connection is not open");
        return;
      }
    
      const message = {
        to: username,
        message: newMessage.trim() // Trim any leading/trailing spaces from the message
      };
    
      // Stringify the message object into valid JSON
      const messageString = JSON.stringify(message);
    
      ws.send(messageString);
      setMessages((prev) => [...prev, { content: newMessage, id: 0, receiver_id: parseInt(id), sender_id: 0 }]);
      setNewMessage("");
    };

   
   
  return (
    // <div>
    <Card className=" h-[92%] bg-white shadow-lg flex flex-col">
      <CardContent className="flex-1 overflow-y-auto">
        <div className="space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${
                message.sender_id == parseInt(id) ? "justify-start" : "justify-end"
              }`}
            >
              <div
                className={`p-3 rounded-lg ${
                  message.sender_id === parseInt(id)
                  ? "bg-gray-200 text-gray-800"
                    : "bg-blue-500 text-white"
                }`}
              >
                <p>{message.content}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
      <div className="p-4 border-t border-gray-300 flex items-center gap-2">
        <Input
          placeholder="Type a message"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          className="flex-1 border-gray-300 focus:ring-2 focus:ring-blue-500"
        />
        <Button variant="default" onClick={handleSendMessage}>
        {/* <Button variant="default"> */}
            Send</Button>
      </div>
    </Card>
    // </div>
    //  <ChatWindow/>
  );
};

export default ChatWindowHai;
