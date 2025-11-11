"use client";

import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "@/lib/firebase"; // ✅ correct import path
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: name });
      console.log("✅ Registered user:", userCredential.user);
      router.push("/login"); // or /dashboard
    } catch (err: any) {
      console.error(err);
      setError(err.message);
    }
  };
  "use client";

import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";  // ✅ make sure this import is correct

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Register button clicked ✅");

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      console.log("User created ✅", userCredential.user);
      alert("Account created successfully!");
    } catch (err: any) {
      console.error("Firebase error ❌", err.message);
      alert(err.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-white">
      <h2 className="text-2xl font-semibold mb-6">Create Account</h2>

      <form
        onSubmit={handleRegister}
        className="flex flex-col w-80 gap-3 bg-[#141414] p-6 rounded-xl shadow-lg"
      >
        <input
          type="text"
          placeholder="Full Name"
          className="rounded-md px-3 py-2 text-black"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          className="rounded-md px-3 py-2 text-black"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="rounded-md px-3 py-2 text-black"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="bg-gradient-to-r from-purple-500 to-blue-500 hover:scale-105 transition-all py-2 rounded-md text-white"
        >
          Register
        </button>
      </form>
    </div>
  );
}


  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#0F0C29] via-[#302B63] to-[#24243E]">
      <div className="p-8 bg-white/10 backdrop-blur-lg rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-semibold text-white mb-6">Create Account</h2>

        <form onSubmit={handleRegister} className="flex flex-col space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-3 rounded-lg bg-white/20 text-white focus:outline-none"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-3 rounded-lg bg-white/20 text-white focus:outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-3 rounded-lg bg-white/20 text-white focus:outline-none"
          />

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            type="submit"
            className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white py-3 rounded-lg font-medium hover:opacity-90 transition-all"
          >
            Register
          </button>
        </form>

        <p className="text-gray-300 text-sm mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-purple-400 hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
