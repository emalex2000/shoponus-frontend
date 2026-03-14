"use client";

import { useState } from "react";

export default function SignupPage() {

  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password1: "",
    password2: "",
  });

  const [errors, setErrors] = useState<any>({});
  const [success, setSuccess] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setErrors({});
    setSuccess("");

    const res = await fetch("http://localhost:8000/api/auth/registration/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (!res.ok) {
      setErrors(data);
    } else {
      setSuccess("Account created successfully 🎉");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-md p-8 border rounded-xl">

        <h1 className="text-3xl font-semibold text-center mb-6">
          Create Account
        </h1>

        {success && (
          <div className="bg-green-100 text-green-700 p-3 rounded mb-4">
            {success}
          </div>
        )}

        {errors.non_field_errors && (
          <div className="bg-red-100 text-red-700 p-3 rounded mb-4">
            {errors.non_field_errors[0]}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <input
              type="email"
              name="email"
              placeholder="Email address"
              onChange={handleChange}
              className="w-full border px-4 py-3 rounded"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email[0]}</p>
            )}
          </div>

          <div>
            <input
              type="text"
              name="username"
              placeholder="Username"
              onChange={handleChange}
              className="w-full border px-4 py-3 rounded"
            />
            {errors.username && (
              <p className="text-red-500 text-sm">{errors.username[0]}</p>
            )}
          </div>

          <div>
            <input
              type="password"
              name="password1"
              placeholder="Password"
              onChange={handleChange}
              className="w-full border px-4 py-3 rounded"
            />
            {errors.password1 && (
              <p className="text-red-500 text-sm">{errors.password1[0]}</p>
            )}
          </div>

          <div>
            <input
              type="password"
              name="password2"
              placeholder="Confirm Password"
              onChange={handleChange}
              className="w-full border px-4 py-3 rounded"
            />
            {errors.password2 && (
              <p className="text-red-500 text-sm">{errors.password2[0]}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded"
          >
            Sign Up
          </button>
            <p>Already have an account? 
              <a href="/login" className="text-sm text-gray-500 hover:text-black">Log in</a>
            </p>
            
          

        </form>
      </div>
    </div>
  );
}