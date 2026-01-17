import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddFoodRecipe() {
  const [recipeData, setRecipeData] = useState({});
  const navigate = useNavigate();

  const onHandleChange = (e) => {
    let val =
      e.target.name === "ingredients"
        ? e.target.value.split(",")
        : e.target.name === "file"
        ? e.target.files[0]
        : e.target.value;

    setRecipeData((prev) => ({ ...prev, [e.target.name]: val }));
  };

  const onHandleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:5000/recipe", recipeData, {
      headers: {
        "Content-Type": "multipart/form-data",
        authorization: "bearer " + localStorage.getItem("token"),
      },
    });

    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <form
        onSubmit={onHandleSubmit}
        className="w-full max-w-2xl bg-white p-8 rounded-xl shadow-md"
      >
        <h2 className="text-2xl font-semibold text-center mb-8">
          Add New Recipe
        </h2>

        {/* Title */}
        <div className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-3 mb-5 items-center">
          <label className="font-medium">Title</label>
          <input
            type="text"
            name="title"
            onChange={onHandleChange}
            className="border rounded-md px-3 py-2 focus:ring-2 focus:ring-green-400 outline-none"
            required
          />
        </div>

        {/* Time */}
        <div className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-3 mb-5 items-center">
          <label className="font-medium">Time</label>
          <input
            type="text"
            name="time"
            onChange={onHandleChange}
            placeholder="e.g. 30 minutes"
            className="border rounded-md px-3 py-2 focus:ring-2 focus:ring-green-400 outline-none"
            required
          />
        </div>

        {/* Ingredients */}
        <div className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-3 mb-5">
          <label className="font-medium mt-2">
            Ingredients
          </label>
          <textarea
            name="ingredients"
            rows="4"
            onChange={onHandleChange}
            placeholder="Comma separated ingredients"
            className="border rounded-md px-3 py-2 focus:ring-2 focus:ring-green-400 outline-none resize-none"
            required
          />
        </div>

        {/* Instructions */}
        <div className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-3 mb-5">
          <label className="font-medium mt-2">
            Instructions
          </label>
          <textarea
            name="instructions"
            rows="4"
            onChange={onHandleChange}
            className="border rounded-md px-3 py-2 focus:ring-2 focus:ring-green-400 outline-none resize-none"
            required
          />
        </div>

        {/* Image */}
        <div className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-3 mb-8 items-center">
          <label className="font-medium">
            Recipe Image
          </label>
          <input
            type="file"
            name="file"
            onChange={onHandleChange}
            className="border rounded-md px-3 py-2 bg-white"
            required
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="block mx-auto bg-green-200 hover:bg-green-300 border border-green-500 px-6 py-2 rounded-md font-medium transition"
        >
          Add Recipe
        </button>
      </form>
    </div>
  );
}
