// ======================================
// FREEINCOM SERVER
// Production Ready Main Entry Point
// ======================================

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");
const hpp = require("hpp");
const morgan = require("morgan");

// ======================================
// Database
// ======================================

const connectDB = require("./config/db");

// ======================================
// Middlewares
// ======================================

const limiter = require("./middleware/rateLimiter");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorMiddleware");

// ======================================
// Routes
// ======================================

const authRoutes = require("./routes/authRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const walletRoutes = require("./routes/walletRoutes");
console.log("Wallet Route Loaded");

const offerwallRoutes = require("./routes/offerwallRoutes");
const withdrawRoutes = require("./routes/withdrawRoutes");
const notificationRoutes = require("./routes/notificationRoutes");

const adminDashboardRoutes = require("./routes/adminDashboardRoutes");
const adminWithdrawRoutes = require("./routes/adminWithdrawRoutes");
const adminUserRoutes = require("./routes/adminUserRoutes");
const settingRoutes = require("./routes/settingRoutes");
const adminLogRoutes = require("./routes/adminLogRoutes");

// ======================================
// Environment Validation
// ======================================

if (!process.env.MONGO_URI) {
  throw new Error("MONGO_URI is missing in .env");
}

if (!process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET is missing in .env");
}

// ======================================
// Connect Database
// ======================================

connectDB();

const app = express();

// ======================================
// Security - Helmet
// ======================================

app.use(
  helmet({
    crossOriginResourcePolicy: false,
  })
);

// ======================================
// CORS
// ======================================

const clientUrl =
  process.env.CLIENT_URL ||
  "http://localhost:5173";

app.use(
  cors({
    origin: clientUrl,
    credentials: true,
  })
);

// ======================================
// Body Parser
// ======================================

app.use(
  express.json({
    limit: "10mb",
  })
);

app.use(
  express.urlencoded({
    extended: true,
  })
);

// ======================================
// Compression
// ======================================

app.use(compression());

// ======================================
// HPP Protection
// ======================================

app.use(hpp());

// ======================================
// Rate Limiter
// ======================================

app.use(limiter);

// ======================================
// Request Logger
// ======================================

app.use(
  morgan(
    process.env.NODE_ENV === "production"
      ? "combined"
      : "dev"
  )
);

// ======================================
// Health Check
// ======================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "FreeIncom API is Running 🚀",
    environment:
      process.env.NODE_ENV || "development",
    timestamp: new Date(),
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "OK",
    uptime: process.uptime(),
    timestamp: new Date(),
  });
});

// ======================================
// API Routes
// ======================================

app.use("/api/auth", authRoutes);

app.use("/api/dashboard", dashboardRoutes);

app.use("/api/wallet", walletRoutes);

app.use("/api/offerwall", offerwallRoutes);

app.use("/api/withdraw", withdrawRoutes);

app.use("/api", notificationRoutes);

// ======================================
// Admin Routes
// ======================================

app.use("/api/admin", adminDashboardRoutes);

app.use("/api/admin", adminWithdrawRoutes);

app.use("/api/admin", adminUserRoutes);

app.use("/api/admin", settingRoutes);

app.use("/api/admin", adminLogRoutes);

// ======================================
// 404 Handler
// ======================================

app.use(notFound);

// ======================================
// Global Error Handler
// ======================================

app.use(errorHandler);

// ======================================
// Start Server
// ======================================

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log("====================================");
  console.log("🚀 FreeIncom API Started");
  console.log("====================================");
  console.log(
    `Environment : ${
      process.env.NODE_ENV || "development"
    }`
  );
  console.log(`Port        : ${PORT}`);
  console.log(
    `Health URL  : http://localhost:${PORT}/health`
  );
  console.log(`CORS Origin : ${clientUrl}`);
  console.log("====================================");
});

// ======================================
// Graceful Shutdown
// ======================================

process.on("SIGINT", () => {
  console.log("\nStopping Server...");

  server.close(() => {
    console.log("Server Stopped");
    process.exit(0);
  });
});

process.on("SIGTERM", () => {
  console.log("\nStopping Server...");

  server.close(() => {
    console.log("Server Stopped");
    process.exit(0);
  });
});