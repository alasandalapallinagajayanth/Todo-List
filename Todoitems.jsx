import './Assets/css/Todoitems.css'
import tick from './Assets/12.png'
import circle from './Assets/circle.jpg'
import OIP from './Assets/OIP1.jpg'


export const Todoitems = ({no,display,text,setTodos}) => {

const deleteTodo = (no) =>{
    let data = JSON.parse(localStorage.getItem("todos"));
    data = data.filter((todo)=>todo.no!==no);
    setTodos(data);
}


    const toggle = (no) =>{
        let data = JSON.parse(localStorage.getItem("todos"));
        for(let i = 0;i<data.length;i++)
        {
            if(data[i].no===no)
            {
                if(data[i].display==="")
                {
                    data[i].display = "line-through";
                }
                else
                {
                    data[i].display = "";
                }
                break;
            }
        }
        setTodos(data);
    }
  return (
    <div className='todoitems'>
     <div className={`todoitems-container ${display}`} onClick={()=>{toggle(no)}}>
        {display===""?<img src={circle} alt=""/>:<img src={tick} alt=""/>}
        <div className="todoitem-text">{text}</div>
     </div>
     <img className='todoitems-crossicon' onClick={()=>{deleteTodo(no)}} src={OIP} alt=""/>
    </div>
  )
}
export default Todoitems