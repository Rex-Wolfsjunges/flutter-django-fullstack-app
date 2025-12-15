const express = require("express");
const hellRoute = require("./routes/hello");

const app = express();
app.use(hellRoute);


app.listen(3000, "0.0.0.0", () => {
  console.log(`Server is running on port 3000`);
});
