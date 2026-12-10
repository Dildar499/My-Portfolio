import "dotenv/config";
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import seedAdmin from "./config/seedAdmin.js";
import projectRoutes from "./routes/projectRoutes.js";
import homePageRoutes from "./routes/HomePageRoutes.js";
import blogRoutes from "./routes/BlogRoutes.js";
import authRoutes from "./routes/AuthRoutes.js";
import messageRoutes from "./routes/MessageRoutes.js";

const requiredEnv = ["MONGO_URI", "JWT_SECRET"];
const missingEnv = requiredEnv.filter((key) => !process.env[key]);

if (missingEnv.length > 0) {
  console.error(
    `Missing required environment variable(s): ${missingEnv.join(", ")}. ` +
      "Copy backend/.env.example to backend/.env and fill it in.",
  );
  process.exit(1);
}

if (process.env.JWT_SECRET.length < 32) {
  console.error("JWT_SECRET must be at least 32 characters long.");
  process.exit(1);
}

const app = express();

const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim().replace(/\/$/, "")) // Removes any trailing slash
  .filter(Boolean);

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like Postman or curl)
      if (!origin) return callback(null, true);

      // Check if origin matches CLIENT_URL or any of your Vercel preview deployments
      const isVercelPreview = /^https:\/\/my-portfolio-.*-dildar-hussain\.vercel\.app$/.test(origin);

      if (allowedOrigins.includes(origin) || isVercelPreview) {
        return callback(null, true);
      }

      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Explicitly handle preflight OPTIONS requests
app.options("*", cors());

app.use(cors({ origin: clientUrls }));
app.use(express.json({ limit: "1mb" }));

const PORT = process.env.PORT || 5000;

app.use("/api/projects", projectRoutes);
app.use("/api/home-page", homePageRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);

app.get("/", (req, res) => {
  res.send("Portfolio Backend is Running!");
});

const startServer = async () => {
  await connectDB();
  await seedAdmin();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer().catch((error) => {
  console.error("Server failed to start:", error.message);
  process.exit(1);
});
