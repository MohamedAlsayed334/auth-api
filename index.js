import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
import express from "express";

dotenv.config();

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY,
);

const app = express();
app.use(express.json());

//##############################
// API Endpoints
//##############################
app.get("/", (req, res) => {
  res.send("Welcome to the Supabase Auth API!");
});

app.post("/auth/signup", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });
  if (error) {
    return res.status(error.status || 500).json({ error: error.message });
  }
  res.status(200).json({ message: "User signed up successfully", data });
});

app.post("/auth/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) {
    return res.status(error.status || 500).json({ error: error.message });
  }
  res.status(200).json({ message: "User logged in successfully", data });
});

app.get("/public/info", (req, res) => {
  res
    .status(200)
    .json({ message: "This is a public endpoint accessible to everyone." });
});

app.get("/protected/profile", async (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    res.status(401).json({ error: "Authorization header is missing" });
    return;
  }
  const token = authHeader.split(" ")[1];
  const { data: user, error } = await supabase.auth.getUser(token);
  if (error) {
    return res.status(error.status || 500).json({ error: error.message });
  }
  res.status(200).json({ message: "Protected profile data", user });
});

// ##############################
// Start the server
// ##############################
const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

server.on("error", (error) => {
  console.error("Error starting the server:", error);
});
