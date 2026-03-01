export const getTaskFromLS =()=>{
    const rawData = localStorage.getItem("taskData")
    if(!rawData) return []
   return JSON.parse(rawData)
}

export const setTaskForLS =(task)=>{
 localStorage.setItem("taskData",JSON.stringify(task))
}