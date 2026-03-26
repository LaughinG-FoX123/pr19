import { useState } from "react";

function Texter() {
    const [text, setText] = useState(``)

    return (
        <>
            <input type="text" onInput={ (e) => {setText(e.target.value.replaceAll(' ', '_')) } } />
            <p>{text}</p>
        </>
    )
}

export default Texter