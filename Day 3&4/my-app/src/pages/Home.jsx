// function Home() {
//     return (
//         <div>
//             <h1>Welcome to Home Page</h1>
//             <p>This is the home page of our application.</p>
//         </div>
//     );
// }

// export default Home;

function Home() {
    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800">
                Welcome to Task Workspace 👋
            </h1>

            <p className="text-gray-500 mt-2">
                Manage your daily tasks easily and stay productive.
            </p>

            <div className="bg-white p-6 rounded-xl shadow mt-6">
                <h2 className="text-xl font-semibold">
                    Dashboard
                </h2>

                <p className="mt-2 text-gray-600">
                    Select Tasks from the sidebar to view your tasks.
                </p>
            </div>
        </div>
    );
}

export default Home;