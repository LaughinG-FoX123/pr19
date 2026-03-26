import { useEffect, useState } from "react"


function Nine() {
    const [time, setTime] = useState(0)
    const [isActive, setActive] = useState(false);
    const [interval, setMyInterval] = useState();

    useEffect(() => {
        if (isActive && !interval) {
            setMyInterval(startTimer());
            console.log(interval);
        } else {
            setMyInterval(clearInterval(interval));
        }        
    }, [isActive])

    useEffect(() => {
        if(time <= 0) {
            setMyInterval(clearInterval(interval));
        }
    }, [time]);


    function startTimer() {
        return setInterval(() => { console.log("тик"); setTime((prev) => prev-1)}, 1000);
    }



    return (
        <>  
            <h1>Обратный отсчёт: {time}</h1>
            <input type="number" value={time} onChange={(e) => {setTime(e.target.value)}}/>
            <br />
            <button onClick={() => {setActive(!isActive)}}>{isActive ? 'stop' : 'start'}</button>
        </>
    )
}

export default Nine