const express = require("express");
const dotenv = require("dotenv").config();
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "https://blockchain-vt.vercel.app",
  "https://blockchain-vt-kyc.vercel.app",
];

app.use(
  cors({
    origin: (origin, callback) =>
      callback(null, !origin || allowedOrigins.includes(origin)),
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => console.log("Database Connected successfuly!"))
  .catch((error) => console.log("Database not connected", error));

app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use("/", require("./routes/authRoute"));

const PORT = 8080;
app.listen(PORT, () => {
  console.log(`PrimeVest Server is Running at Port: ${PORT}`);
});
