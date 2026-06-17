import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { rateLimit } from "express-rate-limit";
import { z } from "zod";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  const newsletterLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // Limit each IP to 5 requests per windowMs
    message: { 
      success: false, 
      message: "Too many requests from this IP, please try again after 15 minutes" 
    },
    standardHeaders: true,
    legacyHeaders: false,
  });

  const emailSchema = z.object({
    email: z.string().email("Invalid email address").max(255),
  });

  const eventRegistrationSchema = z.object({
    eventId: z.number(),
    eventTitle: z.string(),
    name: z.string().min(2).max(100),
    email: z.string().email().max(255),
    phone: z.string().min(5).max(20),
    confirm: z.boolean().refine(v => v === true, "Must confirm attendance"),
  });

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Harrykrown Media API is running" });
  });

  // Event registration
  app.post("/api/events/register", newsletterLimiter, (req, res) => {
    try {
      const data = eventRegistrationSchema.parse(req.body);
      console.log("New event registration:", data);
      // In a real app, save to database/CRM
      res.json({ success: true, message: "Registration successful" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          success: false, 
          message: error.issues[0].message 
        });
      }
      res.status(500).json({ success: false, message: "Server error" });
    }
  });

  // Example booking endpoint
  app.post("/api/bookings", (req, res) => {
    const { name, email, service, date } = req.body;
    console.log("New booking request:", { name, email, service, date });
    res.status(201).json({ success: true, message: "Booking request received" });
  });

  // Newsletter signup
  app.post("/api/newsletter", newsletterLimiter, (req, res) => {
    try {
      const { email } = emailSchema.parse(req.body);
      console.log("New validated newsletter signup:", email);
      // In a real app, you would save this to a database
      res.json({ success: true, message: "Subscribed successfully" });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          success: false, 
          message: error.issues[0].message 
        });
      }
      res.status(500).json({ success: false, message: "Server error" });
    }
  });

  // RSS Feed
  app.get("/api/rss", (req, res) => {
    const feed = `<?xml version="1.0" encoding="UTF-8" ?>
    <rss version="2.0">
    <channel>
      <title>Harrykrown Media Updates</title>
      <link>${process.env.APP_URL || 'http://localhost:3000'}</link>
      <description>Latest news and updates from Harrykrown Media</description>
      <item>
        <title>The Future of PR in the Digital Age</title>
        <link>${process.env.APP_URL || 'http://localhost:3000'}/news/1</link>
        <description>How AI is reshaping PR.</description>
      </item>
    </channel>
    </rss>`;
    res.set("Content-Type", "application/xml");
    res.send(feed);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
