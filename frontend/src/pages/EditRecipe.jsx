import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditRecipe() {
  const [recipeData, setRecipeData] = useState({
    title: "",
    ingredients: "",
    instructions: "",
    time: "",
  });

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const getData = async () => {
      const response = await axios.get(
        `http://localhost:5000/recipe/${id}`
      );

      const res = response.data;
      setRecipeData({
        title: res.title,
        ingredients: res.ingredients.join(","),
        instructions: res.instructions,
        time: res.time,
      });
    };

    getData();
  }, [id]);

  const onHandleChange = (e) => {
    const value =
      e.target.name === "ingredients"
        ? e.target.value
        : e.target.name === "file"
        ? e.target.files[0]
        : e.target.value;

    setRecipeData((prev) => ({
      ...prev,
      [e.target.name]: value,
    }));
  };

  const onHandleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", recipeData.title);
    formData.append("time", recipeData.time);
    formData.append(
      "ingredients",
      recipeData.ingredients.split(",")
    );
    formData.append("instructions", recipeData.instructions);

    if (recipeData.file) {
      formData.append("file", recipeData.file);
    }

    await axios.put(
      `http://localhost:5000/recipe/${id}`,
      formData,
      {
        headers: {
          authorization:
            "bearer " + localStorage.getItem("token"),
        },
      }
    );

    navigate("/myRecipe");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <form
        onSubmit={onHandleSubmit}
        className="w-full max-w-2xl bg-white p-8 rounded-xl shadow-md"
      >
        <h2 className="text-2xl font-semibold text-center mb-8">
          Edit Recipe
        </h2>

        {/* Title */}
        <div className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-3 mb-5 items-center">
          <label className="font-medium">Title</label>
          <input
            type="text"
            name="title"
            value={recipeData.title}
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
            value={recipeData.time}
            onChange={onHandleChange}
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
            value={recipeData.ingredients}
            onChange={onHandleChange}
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
            value={recipeData.instructions}
            onChange={onHandleChange}
            className="border rounded-md px-3 py-2 focus:ring-2 focus:ring-green-400 outline-none resize-none"
            required
          />
        </div>

        {/* Image */}
        <div className="grid grid-cols-1 md:grid-cols-[150px_1fr] gap-3 mb-8 items-center">
          <label className="font-medium">
            Change Image
          </label>
          <input
            type="file"
            name="file"
            onChange={onHandleChange}
            className="border rounded-md px-3 py-2 bg-white"
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="block mx-auto bg-green-200 hover:bg-green-300 border border-green-500 px-6 py-2 rounded-md font-medium transition"
        >
          Update Recipe
        </button>
      </form>
    </div>
  );
}
