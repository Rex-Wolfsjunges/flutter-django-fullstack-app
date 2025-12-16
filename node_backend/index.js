const express = require("express");
const mongoose = require("mongoose");

const authRouter = require("./routes/auth");

const DB = "mongodb+srv://rex19960408_db_user:69o124dlHuWkTa9h@cluster0.5vqexd0.mongodb.net/?appName=Cluster0"

const app = express();
app.use(express.json());
app.use(authRouter);

mongoose.connect(DB).then(() => {
  console.log("MongoDB Connected");
})

app.listen(3000, "0.0.0.0", () => {
  console.log(`Server is running on port 3000`);
});
