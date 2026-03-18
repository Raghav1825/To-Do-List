import React,{useState} from 'react'
function ToDoList(){
    const[tasks,setTasks]=useState([]);
    const[newTask,setNewTask]=useState("");

    function handleInputChange(event){
        setNewTask(event.target.value);
    }
    function addTask(){
        if(newTask.trim()!==""){
            setTasks(t=>[...t,newTask]);
            setNewTask("");
        }
    }
    function deleteTask(index){
        const updateTask=tasks.filter((element,i)=> i!==index);
        setTasks(updateTask);
    }
    function moveTaskUp(index){
        if(index>0){
            const updatedTasks=[...tasks];
            //for swaping
            [updatedTasks[index],updatedTasks[index-1]]=[updatedTasks[index-1],updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }
    function moveTaskDown(index){
        if(index<tasks.length-1){
            const updatedTasks=[...tasks];
            //for swaping
            [updatedTasks[index],updatedTasks[index+1]]=[updatedTasks[index+1],updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }
    return(
        <div className='to-do-list'>
            <h1>To Do List</h1>

            <div className='input-box'>
                <input type='text'  placeholder='Enter a task...' value={newTask} onChange={handleInputChange}></input>
                <button className='add-btn' onClick={addTask}>Add</button>
            </div>

            <ol>
                {tasks.map((task,index)=>
                    <li key={index}>
                        <div className='list-container'>
                        <span className='text'>{task}</span>
                        <button className='delete-button btns' onClick={()=>deleteTask(index)}>Delete Task</button>
                        <button className='move-up btns' onClick={()=>moveTaskUp(index)}>Move Up</button>
                        <button className='move-down btns' onClick={()=>moveTaskDown(index)}>Move Down</button>
                        </div>
                    </li>
                )}
            </ol>
        </div>
    );
}

export default ToDoList