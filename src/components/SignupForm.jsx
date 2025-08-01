import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import signupSchema from "../validations/signupSchema";
import "./SignupForm.css";

const SignupForm = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(signupSchema),
  });

  const onSubmit = (data) => {
    // Navigate to welcome page with user name
    navigate("/welcome", { state: { name: data.name } });
  };

  return (
    <div className="form-container">
      <h2>Signup</h2>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label>Name</label>
        <input {...register("name")} />
        <p className="error">{errors.name?.message}</p>

        <label>Email</label>
        <input type="email" {...register("email")} />
        <p className="error">{errors.email?.message}</p>

        <label>Password</label>
        <input type="password" {...register("password")} />
        <p className="error">{errors.password?.message}</p>

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default SignupForm;