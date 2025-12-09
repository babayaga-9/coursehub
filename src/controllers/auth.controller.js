import jwt from "jsonwebtoken";

const users = [];

const generateAccessToken = (user) => {
  return jwt.sign({ sub: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "15m",
  });
};

const generateRefreshToken = (user) => {
  return jwt.sign(
    { sub: user._id, role: user.role },
    process.env.REFRESH_SECRET,
    { expiresIn: "7d" },
  );
};

export const login = (req, res) => {
  const { username, password } = req.body; // passowrd hashing and check add here
  // replace with mongoose call
  const user = users.find(
    (u) => u.username === username && u.password === password,
  );

  if (!user) return res.status(401).json({ message: "Invalid credentials" });

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.json({ message: "Logged in successfully", token: accessToken });
};

export const refresh = (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken)
    return res.status(401).json({ message: "Refresh token missing" });
  jwt.verify(refreshToken, process.env.REFRESH_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid refresh token" });
    const newAccessToken = generateAccessToken({
      _id: user._id,
      role: user.role,
    });
    res.json({ accessToken: newAccessToken });
  });
};

export const logout = (req, res) => {
  res.clearCookie("refreshToken");
  res.json({ message: "Logged out successfully" });
};
