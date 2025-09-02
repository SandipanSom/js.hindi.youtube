const {Router}= require("express");
const User= require('../models/users')
const { createTokenForUser } = require("../services/authentication"); // added

const router= Router();

//3. when user trys to login:
router.get('/signin', (req, res)=>{
    return res.render("signinPage");
})

//1.user enters this url and he gets a signip page
router.get("/signup", (req, res)=>{
    return res.render("signupPage");
})

//4. user provides mail and password to the server for verification
router.post('/signin', async(req,res)=>{
    const { email, password} = req.body;
    try{
    const token= await User.matchpasswordAndGenerateToken(email, password);

    return res.cookie("token",token).redirect('/');
    
    }catch(error){
        return res.render("signinPage",{
            error: "Password or Email is Wrong"
        } );
    }
})
   

//2. in the signip page, he enters the details and his req is taken as post, then before saving his details, hashed password is created and then data saved, user redirected to home page
router.post('/signup', async(req,res)=>{
    const {fullName, email, password} = req.body;
    try {
        const user = await User.create({
            fullName,
            email,
            password,
        });

        const token = createTokenForUser(user);
        res.cookie("token", token, {
            httpOnly: true,
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
            // secure: true, // enable in production with HTTPS
            // sameSite: 'lax'
        });

        return res.redirect('/'); // direct to create-blog page
    } catch (err) {
        console.error("Signup error:", err);
        return res.status(400).render("signupPage", { error: "Signup failed. Try again." });
    }
});

router.get('/logout', (req,res)=>{
    res.clearCookie("token").
    redirect('/');
});



module.exports= router;