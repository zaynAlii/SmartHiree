import { str } from "@/app/store/slices/slice"
import ChatWindowHai from "../components/chatbidow"

const page =async ({params}:{params:Promise<{username:str[]}>}) => {
  

    const messageTo=(await params).username[0]
    const id=(await params).username[1]
    console.log(messageTo)
    const Username=decodeURIComponent(messageTo)
    return (
        <div className=" h-[90%]">
          <h2 className=" flex items-center pl-8 font-bold h-12 border mb-1 text-lg ">{Username} </h2>
          <ChatWindowHai usernam={messageTo} id={id}/>
        </div>
    //  <ChatWindow/>    
  )
}

export default page