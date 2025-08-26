'use client'
import { use, useState } from "react";

export default function Home() {
  const [word,setWord] = useState("")
  const [containsUpperCase,setcontainsUpperCase] = useState(false)
  const [containsLowerCase,setcontainsLowerCase] = useState(false)
  const [containsNumber,setcontainsNumber] = useState(false)
  const [containsSymbol,setcontainsSymbol] = useState(false)
  const [strength,setStrength] = useState("weak")


  const handleInputChange = (e) => {
    let temp = e.target.value
    setWord(temp) 
    checkWord(temp)
    checkStrength(temp)
  }

  const checkWord = (word:string) => {
    setcontainsUpperCase((/[A-Z]/.test(word)))
    setcontainsLowerCase((/[a-z]/.test(word)))
    setcontainsNumber((/[0-9]/.test(word)))
    setcontainsSymbol((/[^A-Za-z0-9]/).test(word))
  }

  const checkStrength = (word:string) => {
    if(containsLowerCase && containsUpperCase && containsNumber && containsSymbol){
      if(word.length >= 6 && word.length <=14){
        setStrength("medium")
      }
      else if (word.length >=15){
        setStrength("strong")
      }
    }
    else{
      setStrength("weak")
    }
  }
  console.log(word)
  return (
    <div className="flex flex-col items-center bg-slate-900 h-screen space-y-3 p-5">
      <div className="mt-3">
        <p className="text-3xl text-white">Password Strength</p>
      </div>
      <div className="bg-white text-black p-3 space-y-1.5 rounded-sm">
          <input placeholder="Enter the password" className="p-3 text-3xl rounded-2xl border-2 border-black" onChange={handleInputChange}></input>
          <div className="flex flex-wrap justify-between gap-2 text-gray-400">
            <p className={containsUpperCase?"text-blue-600":""}>Upper case</p>
            <p className={containsLowerCase?"text-blue-600":""}>Lower case</p>
            <p className={containsNumber?"text-blue-600":""}>Number</p>
            <p className={containsSymbol?"text-blue-600":""}>Symbol</p>
          </div>
      </div>
      <div className="w-full max-w-md h-4 bg-gray-300 rounded-lg overflow-hidden">
        <div
          className="h-4 bg-blue-500 rounded-lg"
          style={{ width: "50%" }}
        ></div>
      </div>

      <div className="text-white">
        <p>Password has {word.length} chars</p>
      </div>
      <div className="text-white">
        <p>Your password is {strength}</p>
      </div>

    </div>
  );
}
