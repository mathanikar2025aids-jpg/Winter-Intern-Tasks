import { useState, useEffect } from "react";

function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchTasks() {
            try {
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/todos"
                );

                const data = await response.json();
                setTasks(data);
            } catch (error) {
                console.log("Error fetching tasks", error);
            } finally {
                setLoading(false);
            }
        }

        fetchTasks();
    }, []);

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">
                My Tasks
            </h1>

            {loading ? (
                <p>Loading tasks...</p>
            ) : (
                <table className="w-full bg-white shadow rounded-lg">
                    <thead className="bg-gray-200">
                        <tr>
                            <th className="p-3 text-left">ID</th>
                            <th className="p-3 text-left">Task Title</th>
                            <th className="p-3 text-left">Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {tasks.map((task) => (
                            <tr key={task.id} className="border-b">
                                <td className="p-3">{task.id}</td>

                                <td className="p-3">{task.title}</td>

                                <td className="p-3">
                                    {task.completed ? (
                                        <span className="text-green-600">
                                            Completed
                                        </span>
                                    ) : (
                                        <span className="text-orange-500">
                                            Pending
                                        </span>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default Tasks;