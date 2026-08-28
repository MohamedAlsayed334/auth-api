export const getInfo = (req, res) => {
  res
    .status(200)
    .json({ message: "This is a public endpoint accessible to everyone." });
};
