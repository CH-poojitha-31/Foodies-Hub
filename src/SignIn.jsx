import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import "./SignIn.css";

function SignIn() {
  let { register, handleSubmit, reset } = useForm();

  let navigate = useNavigate();

  let loginLogics = (loginData) => {
    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Check the login data present in registered users or not
    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email && user.password === loginData.password,
    );

    if (validUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));
      navigate("/home");

      // Refresh page
      window.location.reload();
    } else {
      alert("login Faillllll Please wake up check code");
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit(loginLogics)}>
        <input
          type="email"
          placeholder="Email"
          {...register("email", { required: true })}
        />

        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: true })}
        />

        <button type="submit">SignIn</button>

        <p className="login-text">
          New User? <Link to="/signup">SignUp</Link>
        </p>
      </form>
    </>
  );
}

export default SignIn;