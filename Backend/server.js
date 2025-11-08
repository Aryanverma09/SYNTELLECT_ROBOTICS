import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// POST route for contact form
app.post("/contact", (req, res) => {
  console.log("📩 New contact form submission:");
  console.log(req.body); // will show in your VS Code terminal
  res.json({ message: "Form received successfully!" });
});

app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));
