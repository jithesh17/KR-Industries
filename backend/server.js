const express = require("express");
const cors = require ("cors");
require ("dotenv").config();
const connectDB = require("./config/db");
const enquiryRoutes = require("./routes/enquiryRoutes");


const app = express();

//middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use("/api/enquiries", enquiryRoutes);




//Test route
app.get("/",(req,res)=>{
    res.send("KR industries is running");
});


//Start server
const PORT = process.env.port || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();