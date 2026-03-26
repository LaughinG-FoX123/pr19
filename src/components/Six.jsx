import { useEffect, useState } from "react";

function Six() {
    const [time, setTime] = useState()

    useEffect(() => {
        setInterval(() => {setTime(timer())}, 1000)
    }, [])

    return (
        <>
            { <h1>Время: {time}</h1> }
        </>
    )
}

function timer() {
    let now = new Date()
    let currentTime = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
    return currentTime
}

export default Six