import React, { useState } from 'react';
import axios from 'axios';

export default function InputForm({ setIsOpen }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState('');

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isSignUp ? 'signUp' : 'login';

    try {
      const res = await axios.post(
        `http://localhost:5000/${endpoint}`,
        { email, password }
      );

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setIsOpen(false); // close modal on success
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={() => setIsOpen(false)} // close when clicking backdrop
    >
      <form
        onSubmit={handleOnSubmit}
        onClick={(e) => e.stopPropagation()} // prevent backdrop click
        className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg flex flex-col gap-6"
      >
        <h2 className="text-2xl font-bold text-center">
          {isSignUp ? 'Sign Up' : 'Login'}
        </h2>

        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label className="font-medium text-gray-700">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        <button
          type="submit"
          className="rounded-md bg-green-500 py-2 font-semibold text-white transition hover:bg-green-600"
        >
          {isSignUp ? 'Sign Up' : 'Login'}
        </button>

        {error && (
          <p className="text-center text-red-500 text-sm">{error}</p>
        )}

        <p
          onClick={() => setIsSignUp((prev) => !prev)}
          className="cursor-pointer text-center text-blue-600 hover:underline"
        >
          {isSignUp
            ? 'Already have an account?'
            : 'Create new account'}
        </p>
      </form>
    </div>
  );
}
