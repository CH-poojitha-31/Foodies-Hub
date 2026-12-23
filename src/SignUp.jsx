import React from 'react';
import { useForm } from "react-hook-form";

function SignUp() {
  const { register, handleSubmit, reset } = useForm();

  let registerLogics = (userdata) => {
    // Get the users from local storage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Add the new user to the existing array
    users.push(userdata);

    // Store the updated users in local storage
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");
    reset();
  };

  return (
    <>
      <form onSubmit={handleSubmit(registerLogics)}>
        <input
          type="text"
          placeholder="Enter User name"
          {...register("name", { required: true })}
        />
        <br></br>

        <input
          type="password"
          placeholder="Enter Password"
          {...register("password", { required: true })}
        />
        <br></br>

        <input
          type="email"
          placeholder="Enter Email Address"
          {...register("email", { required: true })}
        />
        <br></br>

        <input
          type="number"
          placeholder="Phone Number"
          {...register("phone", { required: true })}
        />
        <br></br>

        <button type="submit">SignUp</button>
      </form>
    </>
  );
}

export default SignUp;