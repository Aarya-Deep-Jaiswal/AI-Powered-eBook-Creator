require("dotenv").config();
const express=require("express");
const cors=require("cors");
const path=require("path");
const connectDB=require("./config/db")

const authRoutes=require("./routes/authRoutes")

const app=express();

//middlewares to handle CORS

app.use(
    cors({
        origin:"*",
        methods:["GET","POST","PUT","DELETE"],
        allowedHeaders:["Content-Type","Authorization"],
    })
)

//Connect Database
connectDB();

//middleware
app.use(express.json());

//static folder for uploads
app.use("/backend/uploads",express.static(path.join(__dirname,"uploads")));

//Routes here
app.use("/api/auth",authRoutes);

//start server
const PORT=process.env.PORT || 5000;
app.listen(PORT,()=> console.log(`Server running on port:${PORT}`));
