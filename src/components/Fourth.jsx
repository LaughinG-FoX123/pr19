import { useEffect } from "react";

function Fourth() {
    useEffect(() => {
        console.log('Компонент загружен!')
    }, [])
}

export default Fourth