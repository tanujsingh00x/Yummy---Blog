import React from "react";
import profileImg from "../assets/profile.png";
import { useLoaderData } from "react-router-dom";

export default function RecipeDetails() {
  const recipe = useLoaderData();

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      
      {/* Author */}
      <div className="flex items-center gap-3 mb-4">
        <img
          src={profileImg}
          alt="Profile"
          className="w-12 h-12 rounded-full border"
        />
        <h5 className="text-gray-700 font-medium">{recipe.email}</h5>
      </div>

      {/* Title */}
      <h2 className="text-3xl font-bold mb-5">{recipe.title}</h2>

      {/* Recipe Image */}
      <div className="flex justify-center mb-8">
        <img
          src={`http://localhost:5000/images/${recipe.coverImage}`}
          alt={recipe.title}
          className="w-full max-w-sm rounded-xl shadow-md"
        />
      </div>

      {/* Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Ingredients */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h4 className="text-xl font-semibold mb-4">Ingredients</h4>
          <ul className="list-disc list-inside space-y-2 text-gray-700">
            {recipe.ingredients.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Instructions */}
        <div className="bg-white p-6 rounded-xl shadow">
          <h4 className="text-xl font-semibold mb-4">Instructions</h4>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">
            {recipe.instructions}
          </p>
        </div>
      </div>
    </div>
  );
}
