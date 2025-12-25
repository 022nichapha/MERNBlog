import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-white to-purple-200">
      <header>
        <Header />
      </header>

      <main className="flex-grow flex items-center justify-center min-h-screen mx-auto pt-5 mt-5 sm:p-6 lg:p-8">
        <Outlet />
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default Layout;
