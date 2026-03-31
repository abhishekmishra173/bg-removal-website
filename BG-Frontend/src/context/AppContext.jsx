import React, { createContext, useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

// Crucial for 2026 Browser Security / CORS
axios.defaults.withCredentials = true;

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();
  const backendURL = "http://localhost:4000";

  const [image, setImage] = useState(false);
  const [resultImage, setResultImage] = useState(false);
  const [uToken, setuToken] = useState(Cookies.get("token") || ""); // Use empty string instead of false
  const [userData, setUserData] = useState(null);

  // 1. Updated to accept a token directly to avoid state lag
  const loadCreditData = async () => {
    const token = Cookies.get("token");

    // 🕵️ SPY LOG 1: Is the token actually in your browser?
    console.log("--- FRONTEND DEBUG ---");
    console.log("Token pulled from cookie:", token);

    if (!token) {
      console.log("No token found, stopping request.");
      return;
    }

    try {
      const { data } = await axios.get(`${backendURL}/api/user/credits`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        setUserData(data.userData);
      }
    } catch (error) {
      // 🕵️ SPY LOG 2: Unmasking the "Object" to see the real backend error
      const realError = error.response?.data?.message || error.message;
      console.error("The REAL Backend Error is:", realError);

      if (error.response?.status === 401) {
        logout();
      }
    }
  };

  useEffect(() => {
    if (uToken) {
      loadCreditData(uToken);
    }
  }, [uToken, loadCreditData]);

  const handleLogin = async (email, password) => {
    try {
      const { data } = await axios.post(`${backendURL}/api/user/login`, {
        email,
        password,
      });

      if (data.success) {
        // Set Cookie FIRST
        Cookies.set("token", data.token, { expires: 7, sameSite: "strict" });
        // Set State SECOND
        setuToken(data.token);
        toast.success("Login Successful");

        // Pass token directly so it loads immediately
        loadCreditData(data.token);
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  const handleRegister = async (name, email, password) => {
    try {
      const { data } = await axios.post(`${backendURL}/api/user/register`, {
        name,
        email,
        password,
      });
      if (data.success) {
        Cookies.set("token", data.token, { expires: 7 });
        setuToken(data.token);
        toast.success("Account Created Successfully");
        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
    }
  };

  const logout = () => {
    Cookies.remove("token");
    setuToken("");
    setUserData(null);
    navigate("/login");
  };

  const removeBg = async (file) => {
    if (!uToken) {
      toast.error("Please login first");
      return navigate("/login");
    }

    try {
      setImage(file);
      setResultImage(false);
      navigate("/result");

      const formData = new FormData();
      formData.append("image", file);

      const { data } = await axios.post(
        `${backendURL}/api/image/remove-bg`,
        formData,
        { headers: { token: uToken } },
      );

      if (data.success) {
        setResultImage(data.resultImage);
        loadCreditData(uToken);
      } else {
        toast.error(data.message);
        setResultImage(false);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Process failed");
    }
  };

  const value = {
    backendURL,
    handleRegister,
    handleLogin,
    removeBg,
    uToken,
    setuToken,
    userData,
    setUserData,
    image,
    setImage,
    resultImage,
    setResultImage,
    logout,
    loadCreditData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export default AppContextProvider;
