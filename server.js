const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
require('dotenv').config();

const sequelize = require('./db');
const User = require('./models/userModel');
const authRoutes = require('./routes/authRoutes');



const app = express();
app.use((req, res, next) => {
  console.log('hello from server')
  return next();
}
)
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true, 
  })
);
app.use(express.json());
app.use(cookieParser());


app.get("/api/",(req,res)=>{
//print the cookie
    console.log("Cooooooookie",req.cookies)
    // console.log(req)
    res.json("done")
})

app.use('/api/auth', authRoutes);


(async ()=>{
  try {
    console.log('Server on',process.env.PORT ,  process.env.DB_NAME )
    await sequelize.sync({ alter: true }); 

    console.log('DB synced');
    app.listen(4000, ()=> console.log('Server on',process.env.PORT ,  process.env.DB_NAME ));
  } catch (err) {
    console.error(err);
  }
})();