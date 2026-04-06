import { useState } from "react";
import axios from "axios";

export default function ForgotPassword() {
  const [form, setForm] = useState({
    username: "",
    new_password: ""
  });

  const handleReset = async () => {
    try {
      await axios.post("http://127.0.0.1:5000/forgot-password", form);
      alert("Password updated!");
      window.location.href = "/";
    } catch (err) {
      alert(err.response?.data?.msg || "Error");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl font-bold mb-4">Forgot Password</h2>

        <input
          type="text"
          placeholder="Username"
          className="w-full mb-3 p-2 border"
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <input
          type="password"
          placeholder="New Password"
          className="w-full mb-3 p-2 border"
          onChange={(e) => setForm({ ...form, new_password: e.target.value })}
        />

        <button
          onClick={handleReset}
          className="w-full bg-orange-500 text-white p-2 rounded"
        >
          Reset Password
        </button>

        <p className="mt-3 text-sm text-center">
          Back to Login?{" "}
          <span
            className="text-blue-500 cursor-pointer"
            onClick={() => (window.location.href = "/")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}