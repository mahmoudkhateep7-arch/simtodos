"use client"

import { AnimatePresence, motion, Variants } from 'motion/react'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import CorrectSvg from './LogoC'
interface objShape { todoString: string, id: number, marked: boolean }
const obje11111111: objShape = {
  id: 2, marked: false, todoString: 'first todo'
}
export default function Input() {
  const [newId, setNewId] = useState(10)
  const [alltodosArray, setAlltodosarray] = useState<objShape[]>
    ([obje11111111])
  const [inputValue, setInputValue] = useState('')
  const handleAction = () => {
    const len = inputValue.trim().length
    if (len > 0) {
      const newObj: objShape = { id: newId, marked: false, todoString: inputValue }
      setAlltodosarray((prev) => { return [newObj, ...prev,] })
      setNewId((prev) => { return prev + 1 })
      setInputValue((prev) => { return '' })
    }
  }
  const removeItem = (passedId: number) => {
    const filterdarray = alltodosArray.filter((oneObj) => { return oneObj.id != passedId })
    setAlltodosarray(filterdarray)
  }
  const markItem = (passedId: number) => {
    const arr = [...alltodosArray]
    const newArray = arr.map((todoObj) => { return todoObj.id == passedId ? { ...todoObj, marked: !todoObj.marked } : todoObj })
    setAlltodosarray(newArray)
  }
  return (
    <section className={`ppp relative px-2 flex min-h-screen items-center flex-col pb-10 pt-[45vh]`}>
      <div className={`flex absolute left-1/2 -translate-x-1/2 top-10`}>you have {alltodosArray.length} {alltodosArray.length == 1 ? 'todo' : 'todos'}</div>
      <div className={`  min-w-80 max-w-150 w-full  `}>
        <form action={handleAction}>
          <input value={inputValue} onChange={(e) => { setInputValue(e.target.value) }} autoFocus={true} placeholder={'Enter A New Todo'} type="text" className={`border-0 text-2xl outline-0 w-full h-15 bg-black text-white px-6 py-2 `} />

        </form>
        <div className={`flex flex-col gap-2 bg-gray-700 p-1`}>
          <AnimatePresence mode={'sync'}>


            {alltodosArray.map((todoObject, idx) => {
              return (
                <motion.div exit={{ opacity: 0, transition: { duration: .3 } }} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: .4 } }} className={`flex px-1 py-2 bg-gray-800 items-center gap-1 `} key={todoObject.id}>
                  <span className={`flex-1 text-2xl  ${todoObject.marked == true ? 'line-through text-gray-500' : 'text-white'} `}>{todoObject.todoString}</span>
                  <div onClick={() => { markItem(todoObject.id) }}>
                    <CorrectSvg colcoming={todoObject.marked == true ? '#344' : '#8f3'}></CorrectSvg>

                  </div>
                  <span onClick={() => { removeItem(todoObject.id) }} className={`size-10 border rounded-full border-[#38393f] cursor-pointer flex justify-center items-center text-3xl`}>X</span>


                </motion.div>
              )
            })}
          </AnimatePresence>


        </div>
      </div>
    </section>
  )
}
