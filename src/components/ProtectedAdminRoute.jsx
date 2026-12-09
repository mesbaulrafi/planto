import React from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProtectedAdminRoute = ({ children }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" state={{ adminRequired: true }} replace />;
  }

  if (user.role !== "admin") {
    return (
      <div className="min-h-screen bg-[#0d110d] text-white flex items-center justify-center px-4">
        <div className="max-w-md w-full border-2 border-white/15 rounded-[35px] bg-white/5 backdrop-blur-md p-8 text-center">
          <h2 className="text-2xl font-semibold mb-3">Access Denied</h2>
          <p className="text-white/70 mb-6">
            You are signed in as <span className="text-white">{user.email}</span>.
            Only administrators can access the Admin Dashboard.
          </p>
          <div className="flex justify-center gap-3">
            <Link
              to="/"
              className="border border-white/40 px-5 py-2.5 rounded-xl hover:bg-white/10 transition-colors"
            >
              Back to Home
            </Link>
            <Link
              to="/login"
              className="bg-white text-black font-semibold px-5 py-2.5 rounded-xl hover:bg-white/90 transition-colors"
            >
              Switch Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return children;
};

export default ProtectedAdminRoute;
