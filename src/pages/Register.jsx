import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    role: "mdr_user"
  });

  const handleRegister = async () => {
    try {
      await axios.post("http://127.0.0.1:5000/register", form);
      alert("Registered successfully!");
      window.location.href = "/";
    } catch (err) {
      alert(err.response?.data?.msg || "Error");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-80">
        <h2 className="text-xl font-bold mb-4">Register</h2>

        <input
          type="text"
          placeholder="Username"
          className="w-full mb-3 p-2 border"
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-3 p-2 border"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        {/* Role selection */}
        <select
          className="w-full mb-3 p-2 border"
          onChange={(e) => setForm({ ...form, role: e.target.value })}
        >
          <option value="mdr_user">MDR</option>
          <option value="gate_entry_user">Gate Entry</option>
          <option value="dock_user">Dock</option>
          <option value="gate_out_user">Gate Out</option>
          <option value="grr_user">GRR</option>
        </select>

        <button
          onClick={handleRegister}
          className="w-full bg-green-500 text-white p-2 rounded"
        >
          Register
        </button>

        <p className="mt-3 text-sm text-center">
          Already have an account?{" "}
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