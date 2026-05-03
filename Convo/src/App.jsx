import { useState, useRef, useEffect } from 'react'
import './App.css'
import bg from "./assets/background.jpg"
import { IoSend, IoCall, IoVideocam } from "react-icons/io5"
import { IoMdPhotos } from "react-icons/io"
import { FaPaperclip, FaCamera } from "react-icons/fa"
import Chatbox from "./components/Chatbox.jsx"

function App() {
  
  const textAreaDiv = useRef(null);
  const textArea = useRef(null);
  const [textAreaValue, setTextAreaValue]  = useState("");
  const [isFocus, setIsFocus] = useState(false);

  const [chats, setChats] = useState([]);

  function handleChange(e) {
    setTextAreaValue(e.target.value);
    //textAreaDiv.current.style.height = textArea.current.scrollHeight + "px";
  }
  function handleSendMessage(e, isButton) {
    if (e.key === "Enter" || isButton) {
      e.preventDefault();
      if (textArea.current.value.length > 0) {
        setChats(c => [...c, {text: textAreaValue, isRecipient:true}]);
        setTextAreaValue("");
      }
      textArea.current.blur();
    }
  }

  return (
    <div className='w-screen h-screen bg-cover overflow-hidden flex justify-center items-center' style={{backgroundImage:`url(${bg})`}}>
      <div className='max-w-[350px] max-h-[622px] min-w-[350px] min-h-[622px] bg-white rounded-md flex flex-col overflow-hidden'>

        <div className='flex-1 min-h-[52px] max-h-[52px] flex justify-between items-center bg-blue-300 px-3.5 py-0.5'>
          <div className="flex items-center gap-2.5">
            <div className='rounded-full overflow-hidden h-9 w-9'>
              <img src="/blank-profile-picture-973460_960_720.webp" className=''></img>
            </div>
            <h1 className='text-[98%] font-medium'>Valentino Nathan</h1>
          </div>
          <div className='flex gap-3.5'>
            <IoCall className='text-xl'></IoCall>
            <IoVideocam className='text-xl'></IoVideocam>
          </div>
        </div>

        <div className='flex-18 flex flex-col gap-2.5 bg-blue-400 p-2.5 overflow-y-scroll '>
          {chats.map(c => <Chatbox text={c.text} isRecipient={c.isRecipient}></Chatbox>)}
        </div>

        <div className='flex-1 min-h-[52px] max-h-[52px] flex bg-blue-300 justify-center items-center px-2 py-0.5'>
          <div ref={textAreaDiv} className='flex items-center rounded-full h-[33px] bg-white w-full px-3'>

            <div className='pr-2'>
              <FaCamera className='text-lg'/>
            </div>

            <textarea onKeyDown={e => handleSendMessage(e, false)} value={textAreaValue} ref={textArea} onFocus={() => setIsFocus(true)} onBlur={() => setIsFocus(false)} onChange={(e) => handleChange(e)} className='w-full pt-1 outline-0 h-full resize-none' placeholder={isFocus ? "" : "Message..."}></textarea>

            {
              textAreaValue.length > 0 
                ? <div className='p-1.5'>
                    <button onClick={e => handleSendMessage(e, true)} className='flex outline-0'>
                      <IoSend className='text-lg'/>
                    </button>
                  </div>
                : <>
                  <div className='p-1.5'>
                    <FaPaperclip className='text-lg'/>
                  </div>

                <div className='p-1.5'>
                  <IoMdPhotos className='text-lg'/>
                </div>
                </>
            }

          </div>

        </div>
      </div>
    </div>
  )
}

export default App
