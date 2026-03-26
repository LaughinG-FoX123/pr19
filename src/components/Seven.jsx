import { useEffect, useState } from "react";

function Seven() {

    const [text, setText] = useState(``)

    useEffect(() => {
        setTimeout(() => {console.log(text[text.length -1]) }, 1000)
        
    }, [text])

    return (
        <>
            <h1>Значение: {text}</h1>
            <input type="text" value={text} onChange={(e) => {setText(e.target.value)}}/>
        </>
    )
}

export default Seven