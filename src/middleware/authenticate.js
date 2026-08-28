import supabase from "../config/supabase.js";

const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: "Authorization header is missing" });
  }

  const token = authHeader.split(" ")[1];
  const { data: user, error } = await supabase.auth.getUser(token);

  if (error) {
    return res.status(error.status || 500).json({ error: error.message });
  }

  req.user = user;
  next();
};

export default authenticate;
