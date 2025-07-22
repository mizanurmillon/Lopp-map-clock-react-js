import { useEffect, useState } from "react";

const Clock = ({color}) => {
    const [time, setTime] = useState(0);
    useEffect(() => {
        setInterval(() => {
            setTime(new Date().toLocaleTimeString());
        }, 1000);
    },[])
    return (
        <div
            style={{ 
                color: color, 
                backgroundColor: "black",
                width:"200px",
                padding: "5px",
                borderRadius: "10px",
             }}
        >
            <h1>{time}</h1>
        </div>
    );
}

export default Clock;