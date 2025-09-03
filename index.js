const express = require("express");
const app = express();

app.use(express.json());

// API GET
app.get("/api/hello", (req, res) => {
  res.json({ message: "Xin chào từ API Render!" });
});

// API GET có tham số
app.get("/api/user/:name", (req, res) => {
  res.json({ user: req.params.name, msg: `Hello ${req.params.name}` });
});

// API POST
app.post("/api/echo", (req, res) => {
  res.json({ you_sent: req.body });
});

// Render sẽ tự dùng cổng trong biến môi trường PORT
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API đang chạy ở cổng ${PORT}`));
