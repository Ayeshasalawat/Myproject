import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { formSchema } from "../validations/yup";
import { useNavigate } from "react-router-dom"; 
import "../components/SignupForm.css";

function MyForm() {
  const navigate = useNavigate(); 
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(formSchema),
  });

  const onSubmit = (data) => {
    console.log("Submitted Data:", data);
    alert("Login Successful");

    localStorage.setItem("userData", JSON.stringify(data)); 
    navigate("/welcome"); 
  };

  return (
    <div className="form-containr">
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label>Name:</label>
          <input {...register("name")} />
          <p className="error-message">{errors.name?.message}</p>
        </div>

        <div className="form-group">
          <label>Email:</label>
          <input {...register("email")} />
          <p className="error-message">{errors.email?.message}</p>
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input type="password" {...register("password")} />
          <p className="error-message">{errors.password?.message}</p>
        </div>

        <button className="bttn" type="submit">Login</button>
      </form>
    </div>
  );
}

export default MyForm;