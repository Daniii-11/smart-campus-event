const express = require("express");
const session = require("express-session");
const mysql = require("mysql2/promise");
const bcrypt = require("bcryptjs");

const app = express();
const PORT = 3000;
const DATABASE_NAME = "event database";

const database = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: DATABASE_NAME,
  waitForConnections: true,
  connectionLimit: 10
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: "smart-campus-development-secret",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: "lax",
    secure: false,
    maxAge: 1000 * 60 * 60 * 8
  }
}));

app.get("/api/health", async (req, res) => {
  try {
    await database.query("SELECT 1");
    res.json({ success: true, message: "Node and MySQL are connected" });
  } catch (error) {
    console.error("Health check error:", error.message);
    res.status(500).json({ success: false, message: "Database connection failed" });
  }
});

app.post("/api/login", async (req, res) => {
  const departmentId = String(req.body.departmentId || "").trim();
  const password = String(req.body.password || "");

  if (!departmentId || !password) {
    return res.status(400).json({
      success: false,
      message: "Department ID and password are required"
    });
  }

  try {
    const [rows] = await database.execute(
      `SELECT id, department_name, department_code, password_hash
       FROM departments
       WHERE UPPER(department_code) = UPPER(?)
       LIMIT 1`,
      [departmentId]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Department ID not found"
      });
    }

    const department = rows[0];
    const passwordMatches = await bcrypt.compare(password, department.password_hash);

    if (!passwordMatches) {
      return res.status(401).json({
        success: false,
        message: "Incorrect password"
      });
    }

    req.session.department = {
      id: department.id,
      name: department.department_name,
      code: department.department_code
    };

    res.json({ success: true, department: req.session.department });
  } catch (error) {
    console.error("Login error:", error.message);
    res.status(500).json({
      success: false,
      message: `Login server error: ${error.message}`
    });
  }
});

app.get("/api/session", (req, res) => {
  res.json({
    loggedIn: Boolean(req.session.department),
    department: req.session.department || null
  });
});

app.post("/api/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ success: true });
  });
});

app.use(express.static(__dirname));

app.listen(PORT, () => {
  console.log(`Smart Campus server running at http://localhost:${PORT}`);
  console.log(`Using MySQL database: ${DATABASE_NAME}`);
});
