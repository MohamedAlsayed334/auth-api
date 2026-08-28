export const getProfile = (req, res) => {
  res.status(200).json({ message: "Protected profile data", user: req.user });
};

export const getDashboard = (req, res) => {
  res
    .status(200)
    .json({ message: "Protected dashboard data", user: req.user });
};
