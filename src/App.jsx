import React, { useState } from 'react'

export default function App() {
  const [text, setText] = useState("")
  // const [text, setText] = useState("")

  const getValue = (value) => {
    setText(value)
  }

  return (
    <div className="flex items-center justify-center h-screen ">
      <div className='p-5 bg-teal-200 rounded-[8px]'>
        <h1 className='mb-3 text-center text-[25px]'>Calculator</h1>
        <div className="">
          <input className='p-3 rounded dark:bg-teal-500 text-black text-bold text-[20px] h-9 w-55 mt-2 ' value={text} type="text" placeholder='0' onChange={() => setText(eval(text))} readOnly />
          <p className='p-3 rounded-md dark:bg-teal-500 text-black text-bold text-[20px] h-9 w-55 mb-3'>= {text}</p>
        </div>
        <div className="">
          <div className="">
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={() => setText("")} value="AC">AC</button>
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={() => setText(text.slice(0,-1))} value="DEL">DEL</button>
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={(e) => getValue(text + e.target.value)} value="%">%</button>
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={(e) => getValue(text + e.target.value)} value="/">/</button>
          </div>
          <div className="">
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={(e) => getValue(text + e.target.value)} value="7">7</button>
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={(e) => getValue(text + e.target.value)} value="8">8</button>
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={(e) => getValue(text + e.target.value)} value="9">9</button>
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={(e) => getValue(text + e.target.value)} value="*">*</button>
          </div>
          <div className="">
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={(e) => getValue(text + e.target.value)} value="4">4</button>
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={(e) => getValue(text + e.target.value)} value="5">5</button>
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={(e) => getValue(text + e.target.value)} value="6">6</button>
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={(e) => getValue(text + e.target.value)} value="-">-</button>
          </div>
          <div className="">
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={(e) => getValue(text + e.target.value)} value="1">1</button>
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={(e) => getValue(text + e.target.value)} value="2">2</button>
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={(e) => getValue(text + e.target.value)} value="3">3</button>
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={(e) => getValue(text + e.target.value)} value="+">+</button>
          </div>
          <div className="">
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={(e) => getValue(text + e.target.value)} value="0">0</button>
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={(e) => getValue(text + e.target.value)} value="00">00</button>
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={(e) => getValue(text + e.target.value)} value=".">.</button>
            <button className='w-12 h-12 m-1 bg-teal-400 rounded text-bold text-black text-xl' onClick={() => setText(eval(text))} value="=">=</button>
          </div>
        </div>
      </div>
    </div>
  )
}
