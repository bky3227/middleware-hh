import express from "express";

const app = express();
const port = 4001;


app.use(express.json());

app.get("/test", (req, res) => {
  return res.json("Server API is working 🚀");
});

app.post("/assignments", (req, res) => {
    const errors = [];
    const {title, content, category, email} = req.body

  if (!title || typeof title !== "string" || title.trim() === "") {
    errors.push({
      field: "title",
      message: "Title is required and must be a string",
    });
  }

  if (!content || typeof content !== "string") {
    errors.push({
      field: "content",
      message: "Content is required and must be a string",
    });
  } else if (content.length < 500 || content.length > 1000) {
    errors.push({
      field: "content",
      message: "Content length must be between 500 and 1000 characters",
    });
  }

  const allowedCategories = ["Math", "English", "Biology"];
  if (!category || !allowedCategories.includes(category)) {
    errors.push({
      field: "category",
      message: "Category must be Math, English, or Biology",
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || typeof email !== "string" || !emailRegex.test(email)) {
    errors.push({
      field: "email",
      message: "Email must be a valid email address",
    });
  }

  if (errors.length > 0) {
    return res.status(400).json({
      message: "Validation failed",
      errors,
    });
  }

  // สมมุติว่าตรงนี้มีโค้ดที่เขียน Query เชื่อมต่อกับฐานข้อมูล
  // เพื่อสร้าง Assignment เขียนเอาไว้แล้ว
  return res.status(201).json({ message: "Create assignment successfully" });
});

app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});
