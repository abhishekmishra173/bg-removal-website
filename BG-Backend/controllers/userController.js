import user from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// The foolproof fallback secret
const SECRET_KEY = process.env.JWT_SECRET || "my_super_secret_123";

// Register a new user
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await user.findOne({ email });
    if (existingUser) {
      return res
        .status(400)
        .json({ success: false, message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new user({
      name,
      email,
      password: hashedPassword,
    });

    await newUser.save();
    newUser.password = undefined;

    // FIX: Using the foolproof SECRET_KEY
    const token = jwt.sign({ id: newUser._id }, SECRET_KEY, {
      expiresIn: "7d",
    });

    res.status(201).json({
      success: true,
      message: "User Registered Successfully",
      user: newUser,
      token,
    });
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// Login user
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingUser = await user.findOne({ email });
    if (!existingUser) {
      return res
        .status(400)
        .json({ success: false, message: "User does not exist" });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      existingUser.password,
    );
    if (!isPasswordValid) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid credentials" });
    }

    // FIX: Using the foolproof SECRET_KEY
    const token = jwt.sign({ id: existingUser._id }, SECRET_KEY, {
      expiresIn: "7d",
    });

    existingUser.password = undefined;

    res.status(200).json({
      success: true,
      message: "User Logged In Successfully",
      user: existingUser,
      token,
    });
  } catch (error) {
    console.error("Error logging in user:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

// FETCH USER DATA & CREDITS
export const userCredits = async (req, res) => {
  try {
    const { userId } = req.body;
    const userData = await user.findById(userId);

    if (!userData) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.json({
      success: true,
      userData: {
        name: userData.name,
        email: userData.email,
        credits: userData.creditBalance || 0,
      },
    });
  } catch (error) {
    console.error("Error fetching user data:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
