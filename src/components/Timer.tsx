import { useEffect, useState } from "react";

interface TimerProps{
    onExpire: () => void;
}

const Timer = ({onExpire}: TimerProps) => {
    const [seconds, setSeconds] = useState(600);
    
    useEffect(() => {
        if(seconds <= 0){
            onExpire();
            return
        }
        const timer = setInterval(() => {
            setSeconds(prev => prev -1);
        },1000)
        return () => clearInterval(timer);
    },[seconds])
    
    const min = Math.floor(seconds/60);
    const sec = seconds % 60;

    return (
        <div>
            <div className="expires-in mx-auto mt-4 text-center w-50">
                <p className="text-sm bg-[#32589E] text-white p-2 rounded-md">Expires In: {min}′ {sec.toString().padStart(2,'0')}″</p>
            </div>
        </div>
    )
}

export default Timer;