/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react"

export const TodoFrom = ({onAddTodo,editTodo}) => {
    const [inputValue, setInputValue] = useState({id:"",content:"",checked:false})

    const handleInputChange = (value) => {
        setInputValue({id:value,content:value,checked:false})
    }

    const handleFormSubmit =(event)=>{
       event.preventDefault()
      onAddTodo(inputValue)
      setInputValue({id:"",content:"",checked:false})
    }

    useEffect(()=>{
        if(editTodo){
            setInputValue({
           id: editTodo.id,
          content: editTodo.content,
          checked: false,
            })
        }
    },[editTodo])

    return (
        <section className="form">
            <form onSubmit={handleFormSubmit}>
                <div>
                    <input type="text"
                     className="todo-input" 
                     value={inputValue.content} 
                     onChange={(e) => handleInputChange(e.target.value)} autoComplete="off" />
                </div>
                <div>
                    <button type="submit" className="todo-btn">{editTodo ? "Update" : "Add"}</button>
                </div>
            </form>
        </section>
    )
}

