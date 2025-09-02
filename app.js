require("dotenv").config();
const path= require("path");
const express= require("express");
const app= express();
const cookieParser= require("cookie-parser");
const mongoose =require("mongoose");

const Blog= require('./models/blog');

const userRoute= require('./routes/user');
const blogRoute= require('./routes/blog');
const { checkForAuthenticationCookie } = require("./middlewares/authentication");
app.use(express.urlencoded({extended: false}));

const PORT= process.env.PORT || 8000;

mongoose.connect(process.env.MONGO_URL).then(e => console.log("mongoDB connected"));

app.set("view engine", 'ejs');  // Set EJS as the template engine for rendering dynamic views
app.set("views", path.resolve("./views")); // Tell Express where to find the EJS templates (views folder)

app.use(express.urlencoded({extended: false}));
app.use(cookieParser());
app.use(checkForAuthenticationCookie('token'));
app.use(express.static(path.resolve('./public')));


app.get("/", async(req,res)=>{
    const allBlogs= await Blog.find({});
    res.render("home",{ // res.render() will look for 'home.ejs' inside the views folder as we have used view ejs engine 
        user: req.user,
        blogs: allBlogs,
    });
})

app.use("/user", userRoute);
app.use("/blog", blogRoute);

app.listen(PORT, ()=> console.log(`servwer started at PORT: ${PORT}`));