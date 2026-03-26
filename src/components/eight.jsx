import { useEffect, useState } from "react";

function Eigth() {

    const [search, setSearch] = useState(``)
    const [glasLetters, setGlasLetters] = useState(``)

    useEffect(() => {
        const glas = ['а', 'е', 'ё', 'и', 'о', 'у', 'ы', 'э', 'ю', 'я', 'А', 'Е', 'Ё', 'И', 'О', 'У', 'Ы', 'Э', 'Ю', 'Я', 'a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U']
        const lastLetter = search[search.length - 1]
        if (glas.includes(lastLetter)) {
            setGlasLetters(glasLetters + lastLetter)
        }
    }, [search])

    return (
    <>  
        <h1>Значение: {glasLetters}</h1>
        <input type="text"  onInput={(e) => {setSearch(e.target.value)}}/>
    </>
    )
}

export default Eigth