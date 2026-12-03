import { useEffect } from "react";

function Effect() {
    useEffect(() => {
        console.log("Hi from useEffect");

        const timer = setInterval(() => {
            console.log("HELLO students");
        }, 1000);

        return () => {
            clearInterval(timer);
            console.log("Timer Stopped");
        };
    }, []);

    return (
        <>
            <h1>Timer console</h1>
            <h1>Hi</h1>
        </>
    );
}

export default Effect;