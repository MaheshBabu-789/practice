import express from "express";
import bodyParser from "body-parser";

import studentRoutes from "./routes/students.routes.js";
import reportRoutes from "./routes/reports.routes.js";

const app = express();
app.use(bodyParser.json());

// health check
app.get("/", (req, res) => {
  res.send("School API running");
});

// routes
app.use("/students", studentRoutes);
app.use("/reports", reportRoutes);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
