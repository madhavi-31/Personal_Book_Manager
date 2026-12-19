import User from "../models/User.js";
import jwt from "jsonwebtoken";

export async function register(request, response) {
  try {
    const name = request.body.name?.trim();
    const email = request.body.email?.trim().toLowerCase();
    const password = request.body.password;

    if (!name || !email || !password) {
      return response.status(400).json({
        message: "Name, email, and password are required",
      });
    }

    if (password.length < 8) {
      return response.status(400).json({
        message: "Password must be at least 8 characters",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return response.status(409).json({
        message: "Email already registered",
      });
    }

    const user = await User.create({ name, email, password });

    return response.status(201).json({
      id: user._id,
      name: user.name,
      email: user.email,
    });
  } catch (error) {
    if (error?.code === 11000) {
      return response.status(409).json({
        message: "Email already registered",
      });
    }

    if (error?.name === "ValidationError") {
      return response.status(400).json({
        message: Object.values(error.errors)[0]?.message || "Invalid input",
      });
    }

    console.error("Registration failed:", error);
    return response.status(500).json({
      message: "Unable to register user",
    });
  }
}

export async function login(request, response) {
  try {
    const email = request.body.email?.trim().toLowerCase();
    const password = request.body.password;

    if (!email || !password) {
      return response.status(400).json({
        message: "Email and password are required",
      });
    }

    const user = await User.findOne({ email }).select("+password");
    const passwordMatches = user
      ? await user.comparePassword(password)
      : false;

    if (!user || !passwordMatches) {
      return response.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      { userId: user._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
    );

    return response.status(200).json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login failed:", error);
    return response.status(500).json({ message: "Unable to log in" });
  }
}

export async function getMe(request, response) {
  try {
    const user = await User.findById(request.userId);

    if (!user) {
      return response.status(404).json({ message: "User not found" });
    }

    return response.status(200).json({
      id: user._id,
      name: user.name,
      email: user.email,
    });
  } catch (error) {
    console.error("Get current user failed:", error);
    return response.status(500).json({ message: "Unable to get user" });
  }
}
