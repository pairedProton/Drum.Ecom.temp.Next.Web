"use client";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { setCredentials, closeAuthModal } from "../store/authSlice";
import api from "../utils/api";
import { Loader2 } from "lucide-react";

export default function LoginForm({ onSwitch }) {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const dispatch = useDispatch();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await api.post("/auth/login", { phone, password });
      
      const resData = response.data; // axios already parses JSON
      
      // API response: { data: { user: {...}, tokens: { accessToken, refreshToken } } }
      const user = resData?.data?.user || resData?.user || { phone };
      const accessToken = resData?.data?.tokens?.accessToken;
      const refreshToken = resData?.data?.tokens?.refreshToken;

      if (!accessToken) throw new Error("No access token received");

      // Save both tokens
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', accessToken);
        if (refreshToken) localStorage.setItem('refreshToken', refreshToken);
      }

      dispatch(setCredentials({ user, token: accessToken }));
      dispatch(closeAuthModal());
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      <h2 className="text-2xl font-bold text-brown text-center mb-2">Welcome Back</h2>
      
      {error && <div className="text-red-500 text-sm text-center bg-red-50 p-2 rounded">{error}</div>}
      
      <form onSubmit={handleLogin} className="flex flex-col gap-4">
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-brown mb-1">Phone Number</label>
          <input 
            type="tel" 
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue"
            placeholder="Enter your phone number"
            required
          />
        </div>
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-brown mb-1">Password</label>
          <input 
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue"
            placeholder="Enter your password"
            required
          />
        </div>
        
        <button 
          type="submit" 
          disabled={loading}
          className="bg-blue text-white font-bold py-3 rounded-md mt-2 hover:bg-opacity-90 transition-all flex items-center justify-center"
        >
          {loading ? <Loader2 className="animate-spin" /> : "Login"}
        </button>
      </form>
      
      <div className="text-center text-sm text-gray-600 mt-4">
        Don't have an account?{" "}
        <button onClick={onSwitch} className="text-orange font-bold hover:underline">
          Register here
        </button>
      </div>
    </div>
  );
}
