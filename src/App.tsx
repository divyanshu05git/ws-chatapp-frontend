
import './App.css'
import { useEffect, useRef, useState } from 'react'

function App() {
  const [messages,setMessages]=useState(["hi there","hello"])
  const wsRef=useRef();

  useEffect(()=>{
    const ws=new WebSocket("http://localhost:8080")
    ws.onmessage=(event)=>{
      setMessages(m => [...m,event.data] )
    }
    wsRef.current=ws

    ws.onopen = () => {
      ws.send(JSON.stringify({
        type:"join",
        payload:{
          roomId:"red"
        }
      }))
    }
  },[])

  return (
    <div className="h-screen bg-black ">

      <div className="h-[85vh] ">
        {messages.map(message => <div className="flex"> <span className=" bg-white text-black rounded p-4 py-1 m-4">{message}</span> </div>)}
      </div>

      <div className="w-full bg-white flex">
        <input id="message" className="flex-1 p-4"></input>

        <button onClick={()=>{
          //@ts-ignore
          const message=document.getElementById("message")?.value;
          //@ts-ignore
          wsRef.current.send(JSON.stringify({
            type:"chat",
            payload:{
              message
            }
          }))
        }} className="bg-purple-600 text-white">Send Message</button>
      </div>

    </div>
  )
}

export default App
