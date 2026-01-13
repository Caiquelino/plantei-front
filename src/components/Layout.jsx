import { Outlet } from "react-router-dom";
import NavBar from "./NavBar.jsx";
import { Footer } from "./Footer.jsx";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function Layout() {
  return (
    <>
      <NavBar />

      <main
        className="container d-flex justify-content-center align-items-center"
        style={{ minHeight: "30vh" }}
      >
        <Outlet />
      </main>

      <Footer />

      {/* Toast global */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        pauseOnHover
        closeOnClick
      />
    </>
  );
}