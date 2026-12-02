const express = require("express");
const cors = require("cors");
const session = require("express-session");
const bcrypt = require("bcryptjs");
const db = require("./db");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: false, // Local development only
    },
  })
);

const adminUsername = process.env.ADMIN_USERNAME;
const adminPasswordHash = bcrypt.hashSync(process.env.ADMIN_PASSWORD, 10);

app.get("/", (req, res) => {
  res.send("QuickQut backend is running!");
});

// Admin login
app.post("/api/admin/login", async (req, res) => {
  const { username, password } = req.body;

  const validUsername = username === adminUsername;
  const validPassword =
    password && (await bcrypt.compare(password, adminPasswordHash));

  if (!validUsername || !validPassword) {
    return res.status(401).json({ error: "Invalid username or password." });
  }

  req.session.isAdmin = true;
  res.json({ message: "Login successful." });
});

// Admin logout
app.post("/api/admin/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    res.json({ message: "Logged out." });
  });
});

// Check login status
app.get("/api/admin/status", (req, res) => {
  res.json({ isAdmin: req.session.isAdmin === true });
});

// Enquiries: admin login required
app.get("/api/enquiries", (req, res) => {
  if (req.session.isAdmin !== true) {
    return res.status(401).json({ error: "Admin login required." });
  }

  const sql = "SELECT * FROM enquiries ORDER BY created_at DESC";

  db.query(sql, (error, results) => {
    if (error) {
      console.error("Could not fetch enquiries:", error.message);
      return res.status(500).json({ error: "Could not fetch enquiries." });
    }

    res.json(results);
  });
});

// Public enquiry submission remains available
app.post("/api/enquiries", (req, res) => {
  const { name, phone, email, service, message } = req.body;

  if (!name || !phone || !service) {
    return res.status(400).json({
      error: "Name, phone, and service are required.",
    });
  }

  const sql = `
    INSERT INTO enquiries (name, phone, email, service, message)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [name, phone, email || null, service, message || null],
    (error, result) => {
      if (error) {
        console.error("Enquiry save failed:", error.message);
        return res.status(500).json({ error: "Could not save enquiry." });
      }

      res.status(201).json({
        message: "Enquiry saved successfully!",
        id: result.insertId,
      });
    }
  );
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});