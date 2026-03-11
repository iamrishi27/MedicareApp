import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import AppRoutes from "./routes/AppRoutes";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import "./App.css";
import { fetchCurrentUser } from "./features/auth/authSlice";

function App() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token && !user) {
      dispatch(fetchCurrentUser());
    }
  }, [dispatch, user]);

  return (
    <div className="flex flex-col min-h-screen">
      {user && <Header />}

      <main className="flex-1 container mx-auto px-4 py-6">
        <AppRoutes />
      </main>

      {user && <Footer />}
    </div>
  );
}

export default App;