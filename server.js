const express = require("express");
const cors = require("cors");
const connectDB = require("./database/db.js");
const notesRouter = require("./routes/noteRoutes");
require("dotenv").config();

const PORT = process.env.PORT || 5000;
const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/notes", notesRouter);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
