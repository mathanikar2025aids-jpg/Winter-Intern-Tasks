// import { useState } from "react";

// function FormComponent() {
//     const [name, setName] = useState("");

//     return (
//         <>
//             <form>
//                 <input
//                     placeholder="name"
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                 />
//             </form>
//         </>
//     )
// }

// export default FormComponent;

import { useForm } from "react-hook-form";

function FormComponent() {
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm();

    function onSubmit(data) {
        console.log(data);
        alert("Registration Successful!");
    }

    return (
        <div>
            <h1>Student Registration Form</h1>

            <form onSubmit={handleSubmit(onSubmit)}>

                {/* Name */}
                <div>
                    <label>Name:</label>
                    <input
                        type="text"
                        {...register("name", {
                            required: "Name is required",
                            minLength: {
                                value: 3,
                                message: "Name must be at least 3 characters"
                            }
                        })}
                    />
                    <p>{errors.name?.message}</p>
                </div>

                {/* Email */}
                <div>
                    <label>Email:</label>
                    <input
                        type="email"
                        {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: "Enter a valid email"
                            }
                        })}
                    />
                    <p>{errors.email?.message}</p>
                </div>

                {/* Age */}
                <div>
                    <label>Age:</label>
                    <input
                        type="number"
                        {...register("age", {
                            required: "Age is required",
                            valueAsNumber: true
                        })}
                    />
                    <p>{errors.age?.message}</p>
                </div>

                {/* Password */}
                <div>
                    <label>Password:</label>
                    <input
                        type="password"
                        {...register("password", {
                            required: "Password is required",
                            minLength: {
                                value: 8,
                                message: "Password must contain at least 8 characters"
                            }
                        })}
                    />
                    <p>{errors.password?.message}</p>
                </div>

                <button type="submit">Register</button>

            </form>
        </div>
    );
}

export default FormComponent;