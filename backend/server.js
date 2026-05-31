const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");
const { db, saveDB } = require("./db");

const app = express();
const port = 3001;

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!1231231");
});

app.post("/api/sign-up", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  const matchingUser = db.users.find((user) => user.email === email);

  if (matchingUser) {
    return res.status(409).json({ error: "User already exists" });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const id = uuidv4();

  const startingInfo = {
    hairColor: "",
    favoriteFood: "",
    bio: "",
  };

  db.users.push({
    id,
    email,
    passwordHash,
    info: startingInfo,
    isVerified: false,
  });

  saveDB();

  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    return res
      .status(500)
      .json({ error: "Server misconfiguration: JWT_SECRET is not set" });
  }

  let token;

  try {
    token = jwt.sign(
      {
        id,
        email,
        info: startingInfo,
        isVerified: false,
      },
      jwtSecret,
      {
        expiresIn: "2d",
      },
    );
  } catch (error) {
    return res.status(500).json({
      error: "Failed to sign JWT token",
      details: error.message,
    });
  }

  return res.status(201).json({ id, token });
});

app.post("/api/log-in", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      error: "Email and password are required",
    });
  }

  const matchingUser = db.users.find((user) => user.email === email);

  if (!matchingUser) {
    return res.status(401).json({
      error: "Invalid email or password",
    });
  }

  const passwordMatch = await bcrypt.compare(
    password,
    matchingUser.passwordHash,
  );

  if (!passwordMatch) {
    return res.status(401).json({
      error: "Invalid email or password",
    });
  }

  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    return res.status(500).json({
      error: "JWT_SECRET is not set",
    });
  }

  const token = jwt.sign(
    {
      id: matchingUser.id,
      email: matchingUser.email,
      info: matchingUser.info,
      isVerified: matchingUser.isVerified,
    },
    jwtSecret,
    {
      expiresIn: "2d",
    },
  );

  return res.status(200).json({
    token,
  });
});

app.put("/api/users/:userId", (req, res) => {
  const { authorization } = req.headers;
  const { userId } = req.params;

  if (!authorization) {
    return res.status(401).json({
      message: "No authorization header sent",
    });
  }

  const user = db.users.find((user) => user.id === userId);

  if (!user) {
    return res.sendStatus(404);
  }

  const token = authorization.split(" ")[1];

  jwt.verify(token, process.env.JWT_SECRET, async (err, decoded) => {
    if (err) return res.status(401).json({ message: "Unable to verify token" });

    const { id } = decoded;

    if (id !== userId)
      return res
        .status(403)
        .json({ message: "Not allowed to update this userID" });

    const { favoriteFood, hairColor, bio } = req.body;
    const updates = { favoriteFood, hairColor, bio };

    user.info.favoriteFood = updates.favoriteFood || user.info.favoriteFood;
    user.info.hairColor = updates.hairColor || user.info.hairColor;
    user.info.bio = updates.bio || user.info.bio;

    saveDB();

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      return res.status(500).json({
        error: "JWT_SECRET is not set",
      });
    }

    const token = jwt.sign(
      {
        ...user,
      },
      jwtSecret,
      {
        expiresIn: "2d",
      },
    );
    return res.status(200).json({
      token,
    });
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
