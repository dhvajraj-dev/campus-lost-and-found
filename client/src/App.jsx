import { useState } from "react";
import {
  BrowserRouter,
  Link,
  Navigate,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import ReportItem from "./pages/ReportItem.jsx";
import ItemDetails from "./pages/ItemDetails.jsx";
import MyClaims from "./pages/MyClaims.jsx";
import AdminPanel from "./pages/AdminPanel.jsx";
import { setAuthToken } from "./services/api";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
  const savedToken = localStorage.getItem("token");

  if (savedToken) {
    setAuthToken(savedToken);
    return true;
  }

  return false;
});

  function handleLogin(token) {
  localStorage.setItem("token", token);
  setAuthToken(token);
  setIsLoggedIn(true);
}
  function handleLogout() {
  localStorage.removeItem("token");
  setAuthToken(null);
  setIsLoggedIn(false);
}

  return (
    <BrowserRouter>
      <nav className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <Link
            to="/"
            className="text-xl font-bold text-blue-600"
          >
            CampusFind
          </Link>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/"
              className="text-gray-700 hover:text-blue-600"
            >
              Home
            </Link>

            {isLoggedIn ? (
              <>
                <Link
                  to="/report"
                  className="text-gray-700 hover:text-blue-600"
                >
                  Report Item
                </Link>
                <Link
                  to="/claims"
                  className="text-gray-700 hover:text-blue-600"
                >
                 My Claims
                  </Link>
                  <Link
                   to="/admin"
                   className="text-gray-700 hover:text-blue-600"
                  >
                  Admin
                 </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/register"
                  className="text-gray-700 hover:text-blue-600"
                >
                  Register
                </Link>

                <Link
                  to="/login"
                  className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                  Login
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={
            isLoggedIn ? (
              <Navigate to="/" replace />
            ) : (
              <Login onLogin={handleLogin} />
            )
          }
        />

        <Route
          path="/register"
          element={
            isLoggedIn ? (
              <Navigate to="/" replace />
            ) : (
              <Register />
            )
          }
        />

        <Route
          path="/report"
          element={
            isLoggedIn ? (
              <ReportItem />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/items/:id"
          element={<ItemDetails isLoggedIn={isLoggedIn} />}
        />
        <Route
        path="/claims"
        element={
          isLoggedIn ? (
            <MyClaims />
          ) : (
            <Navigate to="/login" replace />
         )
        }
      />
      <Route
       path="/admin"
       element={
         isLoggedIn ? (
           <AdminPanel />
         ) : (
           <Navigate to="/login" replace />
       )
      }
     />
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}