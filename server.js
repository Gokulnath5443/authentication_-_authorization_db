
require("dotenv").config()

let express = require("express");
let app = express();
let cors = require("cors");
app.use(express.json());
app.use(cors());

let userRouter=require("./router/user")
app.use(userRouter)

app.listen(process.env.PORT, (err, res) => {
  if (err) throw err;
  console.log("port connecte");
});


