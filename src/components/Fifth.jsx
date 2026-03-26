import { useEffect, useState } from "react";

function Fifth() {
    const [count, setCount ] = useState(0)

    useEffect(() => {
        console.log(`Счётчик изменился: ${count}`)
    }, [count])

    return (
        <>
            <h1>Счёт: {count}</h1>
            <button onClick={() => setCount(count+1)}>+++</button>
            <button onClick={() => setCount(count-1)}>---</button>
        </>
    )
}

export default Fifth