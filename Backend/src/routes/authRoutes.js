import crypto from "node:crypto";
import express from "express";
import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { signToken } from "../middleware/authMiddleware.js";
import { readLocalStore, writeLocalStore } from "../utils/localStore.js";

const router = express.Router();

/**
 * POST /api/v1/auth/register
 * Creates a new user account and returns a signed JWT token.
 */
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required."
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    if (String(password).length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    if (req.app.locals.useMongo) {
      const existing = await User.findOne({ email: normalizedEmail });
      if (existing) {
        return res.status(409).json({
          success: false,
          message: "An account with this email already exists."
        });
      }
      const created = await User.create({
        name: String(name).trim(),
        email: normalizedEmail,
        password: hashedPassword
      });
      const token = signToken(created);
      return res.status(201).json({
        success: true,
        message: "Account registered successfully.",
        data: {
          token,
          user: {
            id: String(created._id),
            name: created.name,
            email: created.email
          }
        }
      });
    }

    const store = readLocalStore();
    const existing = store.users.find((u) => u.email === normalizedEmail);
    if (existing) {
      return res.status(409).json({
        success: false,
        message: "An account with this email already exists."
      });
    }

    const created = {
      _id: `usr-${crypto.randomUUID().slice(0, 8)}`,
      name: String(name).trim(),
      email: normalizedEmail,
      password: hashedPassword,
      createdAt: new Date().toISOString()
    };
    store.users.push(created);
    writeLocalStore(store);

    const token = signToken(created);
    return res.status(201).json({
      success: true,
      message: "Account registered successfully.",
      data: {
        token,
        user: {
          id: created._id,
          name: created.name,
          email: created.email
        }
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Registration failed."
    });
  }
});

/**
 * POST /api/v1/auth/login
 * Authenticates an existing user with email and password credentials.
 */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    let user = null;

    if (req.app.locals.useMongo) {
      user = await User.findOne({ email: normalizedEmail });
    } else {
      const store = readLocalStore();
      user = store.users.find((u) => u.email === normalizedEmail);
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const passwordValid = await bcrypt.compare(password, user.password);
    if (!passwordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    const token = signToken(user);
    return res.json({
      success: true,
      message: "Signed in successfully.",
      data: {
        token,
        user: {
          id: String(user._id),
          name: user.name,
          email: user.email
        }
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || "Login failed."
    });
  }
});

export default router;
