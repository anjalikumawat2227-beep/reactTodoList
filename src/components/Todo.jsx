import { useState } from "react"
import { DateAndTime } from "./DateTime"
import "./Todo.css"
import { TodoFrom } from "./TodoForm"
import { TodoList } from "./TodoList"
import { getTaskFromLS, setTaskForLS } from "./LocalStorage"

export const Todo = () => {
    const [task, setTask] = useState(() => getTaskFromLS())
    const[editTodo,setEditTodo]= useState(null)

    //handle form submit function
    const handleFormSubmit = (inputValue) => {
        const { id, content, checked } = inputValue;

        // inputfied is empty or not
        if (!content) return;

        // handle edit Todo
        if(editTodo){
           const editTaskTodo= task.map((curTask)=> curTask.id === editTodo.id ? {...curTask,content ,id} : curTask)
            setTask(editTaskTodo)
             setEditTodo(null); // back to add mode
              return;
        }

        // check id the content is already existing or not
        const ifTodoMatch = task.find((curTask) => curTask.content === content)
        if (ifTodoMatch) return;
        setTask((prevTask) => [...prevTask, { id, content, checked }])
    }

    //    setTask in localstorage
    setTaskForLS(task)

    // delete Todo Function 
    const handleDelete = (id) => {     
        const filterTask = task.filter((curTask) => curTask.id !== id)
        setTask(filterTask)
    }
    // handle Checked todo 
    const handleCheckedTodo = (value) => {
        const updateCheckTodo = task.map((curTask) => {
            if (curTask.content === value) {
                return { ...curTask, checked: !curTask.checked }
            } else {
                return curTask;
            }
        })
        setTask(updateCheckTodo)
    }
    // handle Edit Todo
    const handleEditTodo=(id,content,checked)=>{
        setEditTodo({id,content,checked})
        
    }

    //  clear task function
    const handleClearTask = () => {
        setTask([])
    }


    return (
        <section className="todo-container">
            <header>
                <h1>Todo List</h1>
                <DateAndTime />
            </header>
            <TodoFrom onAddTodo={handleFormSubmit} editTodo={editTodo} />

            <section className="myUnOrdList">
                <ul>{task.map((curTask) => {

                    return (
                        <TodoList
                            key={curTask.id}
                            id = {curTask.id}
                            data={curTask.content}
                            checked={curTask.checked}
                            onHandleDeleteTodo={handleDelete}
                            onHandleCheckedTodo={handleCheckedTodo}
                            onHandleEditTodo={handleEditTodo} />
                    )
                })
                }</ul>
            </section>
            <section className="clear-btn" onClick={handleClearTask}>ClearAll</section>
        </section>
    )
}