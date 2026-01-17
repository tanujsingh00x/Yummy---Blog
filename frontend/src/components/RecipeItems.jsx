import React, { useEffect, useState } from "react";
import { Link, useLoaderData, useNavigate, useLocation } from "react-router-dom";
import { BsStopwatchFill } from "react-icons/bs";
import { FaHeart, FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import axios from "axios";

export default function RecipeItems() {
  const recipes = useLoaderData();
  const [allRecipes, setAllRecipes] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  const isMyRecipePage = location.pathname === "/myRecipe";
  const favItems = JSON.parse(localStorage.getItem("fav")) ?? [];

  useEffect(() => {
    setAllRecipes(recipes);
  }, [recipes]);

  const onDelete = async (id) => {
    await axios.delete(`http://localhost:5000/recipe/${id}`);
    setAllRecipes((prev) => prev.filter((r) => r._id !== id));

    const updatedFav = favItems.filter((r) => r._id !== id);
    localStorage.setItem("fav", JSON.stringify(updatedFav));
  };

  const favRecipe = (item) => {
    const exists = favItems.some((r) => r._id === item._id);
    const updatedFav = exists
      ? favItems.filter((r) => r._id !== item._id)
      : [...favItems, item];

    localStorage.setItem("fav", JSON.stringify(updatedFav));
    setAllRecipes([...allRecipes]); // trigger re-render
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {allRecipes?.map((item) => {
          const isFav = favItems.some((r) => r._id === item._id);

          return (
            <div
              key={item._id}
              onDoubleClick={() => navigate(`/recipe/${item._id}`)}
              className="group bg-gray-200 rounded-2xl shadow hover:shadow-xl transition cursor-pointer overflow-hidden"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={`http://localhost:5000/images/${item.coverImage}`}
                  alt={item.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Card Body */}
              <div className="p-4 flex flex-col gap-3">
                <h3 className="text-lg font-semibold truncate">
                  {item.title}
                </h3>

                <div className="flex justify-between items-center text-sm text-gray-600">
                  {/* Time */}
                  <div className="flex items-center gap-1">
                    <BsStopwatchFill className="text-orange-500" />
                    <span>{item.time}</span>
                  </div>

                  {/* Actions */}
                  {!isMyRecipePage ? (
                    <FaHeart
                      onClick={() => favRecipe(item)}
                      className={`text-xl cursor-pointer transition ${
                        isFav
                          ? "text-red-500"
                          : "text-black hover:text-red-600"
                      }`}
                    />
                  ) : (
                    <div className="flex gap-4 text-lg">
                      <Link
                        to={`/editRecipe/${item._id}`}
                        className="text-blue-500 hover:text-blue-700 transition"
                      >
                        <FaEdit />
                      </Link>
                      <MdDelete
                        onClick={() => onDelete(item._id)}
                        className="text-red-500 hover:text-red-700 cursor-pointer transition"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
