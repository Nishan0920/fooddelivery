import express from "express";
import MongoDB from "./db.js";
import userRoutes from "./Routes/UserData.js";
import cors from "cors";
import router from './Routes/foodData.js'


const app = express();
const port = 5000;

MongoDB();

app.use(cors())
app.use(express.json());

app.use("/api", userRoutes);
app.use("/api",router);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
