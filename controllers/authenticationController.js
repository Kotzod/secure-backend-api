import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { users, getNextUserId } from "../data/users.js";

export const signup = async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "username ja password vaaditaan" });
  }

  const existing = users.find((u) => u.username === username);
  if (existing) {
    return res.status(409).json({ error: "käyttäjänimi varattu" });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const newUser = {
    id: getNextUserId(),
    username,
    passwordHash,
  };

  users.push(newUser);

  console.log("Registered users:", users);

  res.status(201).json({ id: newUser.id, username: newUser.username });
};

//login controller

export const login = async (req, res) => {
  const { username, password } = req.body;

  const user = users.find((u) => u.username === username);
  if (!user) {
    return res
      .status(401)
      .json({ error: "No user with that username. Please sign-up." });
  }

  const passwordOk = await bcrypt.compare(password, user.passwordHash);
  if (!passwordOk) {
    return res
      .status(401)
      .json({ error: "The username and password do not match" });
  }

  const payload = { id: user.id, username: user.username };
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "1h" });

  res.json({ token });
};
