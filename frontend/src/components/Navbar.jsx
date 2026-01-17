import React, { useEffect, useState } from "react";
import Modal from "./Modal";
import InputForm from "./InputForm";
import { NavLink } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);      // login modal
  const [menuOpen, setMenuOpen] = useState(false); // mobile menu

  let token = localStorage.getItem("token");
  const [isLogin, setIsLogin] = useState(token ? false : true);
  let user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    setIsLogin(token ? false : true);
  }, [token]);

  const checkLogin = () => {
    if (token) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setIsLogin(true);
    } else {
      setIsOpen(true);
    }
  };

  return (
    <>
      {/* Navbar */}
      <header className="bg-white shadow-md px-4 py-3 md:px-10">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <h2 className="text-xl font-bold text-orange-600">
            Food Blog
          </h2>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-6 items-center font-medium">
            <li>
              <NavLink to="/" className="hover:text-orange-500">
                Home
              </NavLink>
            </li>

            <li onClick={() => isLogin && setIsOpen(true)}>
              <NavLink
                to={!isLogin ? "/myRecipe" : "/"}
                className="hover:text-orange-500"
              >
                My Recipe
              </NavLink>
            </li>

            <li onClick={() => isLogin && setIsOpen(true)}>
              <NavLink
                to={!isLogin ? "/favRecipe" : "/"}
                className="hover:text-orange-500"
              >
                Favourites
              </NavLink>
            </li>

            <li onClick={checkLogin}>
              <p className="cursor-pointer text-orange-600 font-semibold">
                {isLogin ? "Login" : "Logout"}
                {user?.email ? ` (${user.email})` : ""}
              </p>
            </li>
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <ul className="md:hidden mt-4 flex flex-col gap-4 font-medium">
            <li>
              <NavLink to="/" onClick={() => setMenuOpen(false)}>
                Home
              </NavLink>
            </li>

            <li
              onClick={() => {
                isLogin && setIsOpen(true);
                setMenuOpen(false);
              }}
            >
              <NavLink to={!isLogin ? "/myRecipe" : "/"}>
                My Recipe
              </NavLink>
            </li>

            <li
              onClick={() => {
                isLogin && setIsOpen(true);
                setMenuOpen(false);
              }}
            >
              <NavLink to={!isLogin ? "/favRecipe" : "/"}>
                Favourites
              </NavLink>
            </li>

            <li
              onClick={() => {
                checkLogin();
                setMenuOpen(false);
              }}
              className="text-orange-600 font-semibold cursor-pointer"
            >
              {isLogin ? "Login" : "Logout"}
              {user?.email ? ` (${user.email})` : ""}
            </li>
          </ul>
        )}
      </header>

      {/* Login Modal */}
      {isOpen && (
        <Modal onClose={() => setIsOpen(false)}>
          <InputForm setIsOpen={() => setIsOpen(false)} />
        </Modal>
      )}
    </>
  );
}
