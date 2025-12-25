import React, { useState, useEffect, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";
import AuthService from "../services/authentication.service";
import { UserContext } from "../context/UserContext";

const Register = () => {
  const navigate = useNavigate();
  const { userInfo } = useContext(UserContext);

  const [user, setUser] = useState({
    username: "",
    password: "",
  });

  // --- เช็คว่าถ้า Login อยู่แล้ว ให้ดีดไปหน้าแรก ---
  useEffect(() => {
    if (userInfo?.username) {
      navigate("/");
    }
  }, [userInfo, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user.username || !user.password) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Username and password are required!",
      });
      return;
    }

    try {
      const response = await AuthService.register(user.username, user.password);
      if (response.status === 200 || response.status === 201) {
        Swal.fire({
          icon: "success",
          title: "Registration successful!",
          text: response.data.message || "You can now login.",
        }).then(() => {
          navigate("/login");
        });
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: error.response?.data?.message || "Something went wrong!",
      });
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen ">
      <div className="w-md max-w-md bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center mb-6">Register</h2>

        {/* ใช้ onSubmit ที่นี่ที่เดียวพอครับ */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block mb-2 font-medium" htmlFor="username">
              Username
            </label>
            <input
              type="text"
              id="username"
              name="username"
              placeholder="Enter your username"
              onChange={handleChange}
              value={user.username}
              required
              className="input input-bordered w-full"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium" htmlFor="password">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              onChange={handleChange}
              value={user.password}
              required
              className="input input-bordered w-full"
            />
          </div>

          <button type="submit" className="btn btn-primary w-full mt-4">
            Register
          </button>
        </form>

        <p className="text-sm text-center mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
