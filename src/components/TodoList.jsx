import{ MdCheck, MdDeleteForever, MdEdit} from "react-icons/md"

export const TodoList = ({data,id,checked,onHandleDeleteTodo,onHandleCheckedTodo,onHandleEditTodo}) => {
    
    return (
        <li className="todo-item"><span className={checked ? "checkList":"notcheckList"}>{data}</span>
            <button className="check-btn" onClick={()=>onHandleCheckedTodo(data) }><MdCheck /></button>
            <button className="delete-btn" onClick={() =>onHandleDeleteTodo(id)}><MdDeleteForever /></button>
            <button className="edit-btn" onClick={()=>onHandleEditTodo(id,data,checked)}><MdEdit/></button>
        </li>

    )
}

