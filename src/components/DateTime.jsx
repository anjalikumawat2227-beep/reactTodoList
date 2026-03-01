import { useEffect, useState } from "react"

export const DateAndTime = () => {
  const [dateTime, setDateTime] = useState("")

  useEffect(()=>{
    const timeInterVal = setInterval(() => {
      const now = new Date()
      const formattedDate = now.toLocaleDateString()
      const formattedTime = now.toLocaleTimeString()
      setDateTime(`${formattedDate} - ${formattedTime}`)
    }, 1000)
  
  return ()=> clearInterval(timeInterVal)
  },[])

  return (
    <div>
      <h2 className="date-time">{dateTime}</h2>
    </div>
  )
}