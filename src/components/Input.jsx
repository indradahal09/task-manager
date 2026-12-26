import {  useState } from "react";
import axios from 'axios';

function Input() {
    const [task, setTask] = useState('');
    const [date, setDate] = useState('');

    let taskObject = {
        task,
        date
    }

    const handleSubmit = async () => {
        axios.post('http://127.0.0.1:8000/create_task', taskObject)
            .then((res) => {
                console.log(res.data);
            })
    }

    return (
        <div className="flex items-center justify-center gap-2">
            <input value={task} onChange={(e) => setTask(e.target.value)} className="p-2 border-2 border-black font-Arial w-[40vw]" type="text" placeholder="Enter the task" />
            
            <input value={date} onChange={(e) => setDate(e.target.value)} type="date" className="border-2 px-[2vw] py-[0.6vw]" />

            <button className="bg-green-700 px-4 py-[0.7vw] text-white rounded-[5px] cursor-pointer uppercase" onClick={
                () => {
                    handleSubmit();
                    setTask('');
                    setDate('');
                }
            }>Add</button>
        </div>
    )
}

export default Input;