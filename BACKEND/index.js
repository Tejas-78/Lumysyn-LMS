import dotenv from "dotenv";
import dns from 'dns';
import app from "./app.js";
import connectDB from "./src/config/mongoose.DB.js";

dotenv.config();

dns.setServers(['1.1.1.1', '8.8.8.8']); 
// Connect to MongoDB
connectDB();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});