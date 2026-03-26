import { useState } from "react";
import './thirdCss.css'

function Slaider() {
const [toggle, setToggle] = useState(0)
const defenition = toggle ? "вкл" : "выкл"


    return (
        <>
            <label htmlFor="">Значение: {defenition}</label>
            <br />
            <input type="range" value={toggle} min={0} max={1} onInput={ (e) => {
                if (e.target.value == 1) {
                    setToggle(1)
                } else {
                    setToggle(0)
                }
            } }/>
        </>
    )

}

export default Slaider