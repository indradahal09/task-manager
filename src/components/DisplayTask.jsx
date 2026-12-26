import axios from "axios";
import { useEffect, useState } from "react";

function DisplayTask() {
    const [taskArray, setTaskArray] = useState([]);

    useEffect(() => {
        const getTask = async () => {
            await axios.get('http://127.0.0.1:8000/get_task')
            .then((res) => {
                setTaskArray(res.data);
            })
        }

        getTask()
    }
    )
        

    const deleteTask = async (taskId) => {
        axios.delete(`http://127.0.0.1:8000/delete_taks/${taskId}`)
            .then((res) => {
                console.log(res.data);
            })
    }


    return (
        taskArray.map((taskObject, id) => {
            return (
                <div key={id} className="mt-2  flex gap-5 items-center justify-between w-[60vw]">


                    <input type="checkbox" onClick={() => deleteTask(taskObject.id)} className="h-5 w-5" />

                    <div className={`w-[40vw] uppercase`}>
                        {taskObject.task}
                    </div>

                    <div className="w-[10vw]">
                        {taskObject.date}
                    </div>

                    <button className="uppercase bg-red-700 text-white py-[0.8vw] px-[1vw] rounded-[5px] cursor-pointer" onClick={() => deleteTask(taskObject.id)}>Delete</button>
                </div>
            )
        })
    )
}


export default DisplayTask;