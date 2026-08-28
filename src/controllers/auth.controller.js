import supabase from "../config/supabase.js";

export const signup = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const { data, error } = await supabase.auth.signUp({ email, password });

  if (error) {
    return res.status(error.status || 500).json({ error: error.message });
  }

  res.status(200).json({ message: "User signed up successfully", data });
};

export const login = async (req, res) => {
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
};

export const logout = async (req, res) => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    return res.status(error.status || 500).json({ error: error.message });
  }

  res.status(200).json({ message: "User logged out successfully" });
};
