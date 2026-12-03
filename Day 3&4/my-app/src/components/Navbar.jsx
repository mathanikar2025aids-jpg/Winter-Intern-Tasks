import Profile from "./Profile";

function Navbar(props) {
    return (
        <>
            <profile username={props.username} />
        </>
    )
}

export default Navbar;