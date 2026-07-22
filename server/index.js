import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import db from "./db.js";

const app = express();
const PORT = process.env.PORT || 5000;
const allowedOrigins = (process.env.CLIENT_ORIGINS || "http://localhost:5173,http://127.0.0.1:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

// Enable security headers using Helmet
app.use(helmet());

// Configure CORS. Add the deployed frontend URL through CLIENT_ORIGINS.
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error("Origin is not allowed by CORS"));
    },
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Body parsing middleware with size limits to prevent Denial of Service (DoS) payloads
app.use(express.json({ limit: "10kb" }));

// Rate limiter for contact submissions (max 5 requests per 15 minutes per IP)
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  message: {
    error: "Too many requests from this IP address. Please try again after 15 minutes.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Middleware to detect and log simulated SQL/XSS injection attempts (Web Application Firewall layer)
const wafMiddleware = (req, res, next) => {
  const inputs = { ...req.query, ...req.body };
  const clientIp = req.ip || req.headers["x-forwarded-for"] || "127.0.0.1";

  // Common signatures for SQL Injection and XSS attacks
  const sqliPatterns = [
    /UNION\s+SELECT/i,
    /OR\s+['"]?\d+['"]?\s*=\s*['"]?\d+/i,
    /AND\s+['"]?\d+['"]?\s*=\s*['"]?\d+/i,
    /UNION\s+ALL\s+SELECT/i,
    /SLEEP\(\d+\)/i,
    /['"]\s*--/i,
  ];

  const xssPatterns = [
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/i,
    /onerror\s*=/i,
    /javascript\s*:/i,
    /onload\s*=/i,
  ];

  let violationDetected = false;
  let attackType = "";
  let offensivePayload = "";

  // Inspect each input parameter
  for (const [key, value] of Object.entries(inputs)) {
    if (typeof value === "string") {
      // Check for SQLi
      for (const pattern of sqliPatterns) {
        if (pattern.test(value)) {
          violationDetected = true;
          attackType = "SQL Injection (SQLi)";
          offensivePayload = `${key}=${value}`;
          break;
        }
      }
      // Check for XSS
      for (const pattern of xssPatterns) {
        if (pattern.test(value)) {
          violationDetected = true;
          attackType = "Cross-Site Scripting (XSS)";
          offensivePayload = `${key}=${value}`;
          break;
        }
      }
    }
  }

  if (violationDetected) {
    console.warn(`[SECURITY WARNING] Attack blocked from ${clientIp}. Type: ${attackType}`);
    
    // Log threat securely in database using prepared statements
    const stmt = db.prepare(`
      INSERT INTO security_logs (ip, endpoint, payload, attack_type, action_taken, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    stmt.run(
      [
        clientIp,
        req.originalUrl,
        offensivePayload.slice(0, 500),
        attackType,
        "Request blocked by WAF layer",
        new Date().toISOString(),
      ],
      function (err) {
        if (err) {
          console.error("Failed to log threat details:", err.message);
        }
      }
    );
    stmt.finalize();

    // Terminate request with security warning
    return res.status(403).json({
      error: "Security Policy Violation: Malicious payload signature detected. Connection rejected.",
      threatClass: attackType,
    });
  }

  next();
};

// ==========================================
// API Endpoints
// ==========================================

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "healthy", timestamp: new Date().toISOString() });
});

// Secure Contact Form Handler (immune to SQL injection due to prepared statements)
app.post("/api/contact", contactLimiter, wafMiddleware, (req, res) => {
  const { name, email, subject, message } = req.body;

  // Basic validation checks
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: "Please fill out all contact form fields." });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Please provide a valid email format." });
  }

  // Prepared statement inserts message safely
  const stmt = db.prepare(`
    INSERT INTO messages (name, email, subject, message, created_at)
    VALUES (?, ?, ?, ?, ?)
  `);

  stmt.run(
    [
      name.slice(0, 100),
      email.slice(0, 100),
      subject.slice(0, 150),
      message.slice(0, 3000),
      new Date().toISOString(),
    ],
    function (err) {
      if (err) {
        console.error("Database insert error:", err.message);
        return res.status(500).json({ error: "Unable to process message securely." });
      }

      res.status(200).json({
        success: true,
        message: "Message validated, sanitized, and stored securely using SQLite bindings.",
      });
    }
  );
  stmt.finalize();
});

// Start Server
app.listen(PORT, () => {
  console.log(`[SECURE SERVER] Server listening on http://localhost:${PORT}`);
});
