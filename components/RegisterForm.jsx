"use client";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { setCredentials, closeAuthModal } from "../store/authSlice";
import api from "../utils/api";
import { Loader2 } from "lucide-react";

export default function RegisterForm({ onSwitch }) {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Step 1: Register the user
      await api.post("/auth/register", formData);
      
      // Step 2: Register doesn't return tokens, so auto-login to get them
      const loginResponse = await api.post("/auth/login", {
        phone: formData.phone,
        password: formData.password,
      });

      const loginData = loginResponse.data;
      const user = loginData?.data?.user || { phone: formData.phone, first_name: formData.first_name };
      const accessToken = loginData?.data?.tokens?.accessToken;
      const refreshToken = loginData?.data?.tokens?.refreshToken;

      if (!accessToken) throw new Error("Login after registration failed");

      // Save both tokens
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', accessToken);
        if (refreshToken) localStorage.setItem('refreshToken', refreshToken);
      }

      dispatch(setCredentials({ user, token: accessToken }));
      dispatch(closeAuthModal());
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      <h2 className="text-2xl font-bold text-brown text-center mb-2">Create Account</h2>
      
      {error && <div className="text-red-500 text-sm text-center bg-red-50 p-2 rounded">{error}</div>}
      
      <form onSubmit={handleRegister} className="flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-brown mb-1">First Name</label>
            <input 
              name="first_name"
              value={formData.first_name}
              onChange={handleChange}
              className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue text-sm"
              placeholder="First name"
              required
            />
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-semibold text-brown mb-1">Last Name</label>
            <input 
              name="last_name"
              value={formData.last_name}
              onChange={handleChange}
              className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue text-sm"
              placeholder="Last name"
              required
            />
          </div>
        </div>
        
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-brown mb-1">Email</label>
          <input 
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue text-sm"
            placeholder="Enter your email"
            required
          />
        </div>
        
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-brown mb-1">Phone Number</label>
          <input 
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue text-sm"
            placeholder="Enter phone number"
            required
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-semibold text-brown mb-1">Password</label>
          <input 
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue text-sm"
            placeholder="Create password"
            required
          />
        </div>
        
        <button 
          type="submit" 
          disabled={loading}
          className="bg-orange text-white font-bold py-3 rounded-md mt-2 hover:bg-opacity-90 transition-all flex items-center justify-center"
        >
          {loading ? <Loader2 className="animate-spin" /> : "Register"}
        </button>
      </form>
      
      <div className="text-center text-sm text-gray-600 mt-2">
        Already have an account?{" "}
        <button onClick={onSwitch} className="text-blue font-bold hover:underline">
          Login here
        </button>
      </div>
    </div>
  );
}
