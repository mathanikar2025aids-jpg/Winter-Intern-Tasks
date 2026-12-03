import { useState } from "react";

// function Counter() {

//     const [attendance, setAttendance] = useState(75);
//     const [name, setName] = useState("Nika");
//     const [age, setAge] = useState(18);
//     const [message, setMessage] = useState("hello world")

//     function increment() {
//         setAttendance(attendance + 5)
//         console.log(attendance);
//     }
//     function nameChange() {
//         setName("Mathanika");
//         console.log(name);
//     }
//     function ageIncrement() {
//         setAge(age + 1);
//         console.log(age);
//     }
//     function messageChange() {
//         setMessage("hi this is my first react project");
//         console.log(message);
//     }
//     return (
//         <>
//             <h1>{attendance}</h1>
//             <button onClick={increment}>Increment</button>
//             <h1>{name}</h1>
//             <button onClick={nameChange}>NameChange</button>
//             <h1>{age}</h1>
//             <button onClick={ageIncrement}>AgeChange</button>
//             <h1>{message}</h1>
//             <button onClick={messageChange}>MessageChange</button>
//         </>
//     )
// }
// export default Counter;

// 

import { useEffect } from "react";

function Counter() {
    const [attendance, setAttendance] = useState(0)
    useEffect(() => {
        console.log("Hi from useeffect")
    }, [attendance])
    function increment() {
        setAttendance(attendance + 1)
    }

    return (
        <>
            <h1>Hi</h1>
            <h1>Hi</h1>
            <h1>attendance:{attendance}</h1>
            <button onClick={increment}>Increment</button>
        </>
    );
}

export default Counter;