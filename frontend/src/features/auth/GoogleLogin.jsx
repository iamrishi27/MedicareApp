import React from "react";

const GoogleLogin = () => {
  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:5000/auth/google"; 
  };

  return (
    <button
      onClick={handleGoogleLogin}
      className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
    >
      Continue with Google
    </button>
  );
};

export default GoogleLogin;