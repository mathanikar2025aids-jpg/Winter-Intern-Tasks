import { useContext } from "react";
import UserContext from "./UserContext";

function Profile() {
    const username = useContext(UserContext);

    return (
        <>
            <h1>I'm {username.name}</h1>
            <h2>Age: {username.age}</h2>
        </>
    );
}

export default Profile;