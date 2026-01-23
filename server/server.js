import dotenv from "dotenv";
import app from "./app.js";
import { connectDB } from "./src/config/db.js";
import { startGmailIngestion } from "./src/services/gmailImap.services.js";

dotenv.config({
  path: "./.env",
});

connectDB()
  .then(() => {
    const PORT = process.env.PORT || 8000;

    app.listen(PORT, () => {
      console.log(`Server is listining on port ${PORT}`);
    });

    startGmailIngestion();
  })
  .catch((error) => {
    console.log(`MongoDB connection failed !!!`, error);
    throw error;
  });
