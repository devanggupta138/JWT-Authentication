import app from './app.js'
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js'
import cors from "cors";
import cookieParser from "cookie-parser";

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));
app.use(cookieParser());
// ___________________________Middlewares


// ___________________________Auth Routes

app.use("/auth", authRoutes);

// ____________________________APP setup

const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{
    console.log(`Listening on port ${PORT}`);
});

// ___________________________DATA BASE connection

connectDB()
.then(()=>{
    console.log("ready");
})
.catch((err)=> console.log(err))