import React, { useState } from "react";
import foodRecipe from "../assets/foodpic.jpg";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import RecipeItems from "../components/RecipeItems";
import { useNavigate } from "react-router-dom";
import Modal from "../components/Modal";
import InputForm from "../components/InputForm";

export default function Home() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const addRecipe = () => {
    let token = localStorage.getItem("token");
    if (token) navigate("/addRecipe");
    else setIsOpen(true);
  };

  return (
    <>

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col-reverse md:flex-row items-center gap-10">
        
        {/* LEFT CONTENT */}
        <div className="md:w-1/2 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-5">
            Food Recipe
          </h1>

          <p className="text-gray-600 leading-relaxed mb-6">
            Our food recipe app brings delicious flavors straight to your
            kitchen with easy, step-by-step instructions anyone can follow.
            From quick everyday meals to rich traditional dishes, every recipe
            is carefully curated to help you cook with confidence and joy.
            Discover new tastes, save your favorites, and turn simple
            ingredients into unforgettable meals—because great food starts at home.
          </p>

          <button
            onClick={addRecipe}
            className="bg-green-200 hover:bg-green-300 border border-green-500 px-6 py-3 rounded-lg font-medium transition"
          >
            Share your recipe
          </button>
        </div>

        {/* RIGHT IMAGE */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src={foodRecipe}
            alt="Food"
            className="w-[280px] sm:w-[350px] md:w-[450px] h-auto rounded-[80px]"
          />
        </div>
      </section>

      {/* WAVE BACKGROUND */}
      <div className="-mt-10">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path
            fill="#d4f6e8"
            fillOpacity="1"
            d="M0,32L40,32C80,32,160,32,240,58.7C320,85,400,139,480,149.3C560,160,640,128,720,101.3C800,75,880,53,960,80C1040,107,1120,181,1200,213.3C1280,245,1360,235,1400,229.3L1440,224L1440,320L0,320Z"
          />
        </svg>
      </div>

      {/* LOGIN MODAL */}
      {isOpen && (
        <Modal onClose={() => setIsOpen(false)}>
          <InputForm setIsOpen={() => setIsOpen(false)} />
        </Modal>
      )}

      {/* RECIPE LIST */}
      <section className="max-w-7xl mx-auto px-6 py-10">
        <RecipeItems />
      </section>

    </>
  );
}
