const { createHmac, randomBytes } = require("crypto"); //these are inbuilt function of node to create hashed password 
const { Schema, model} = require("mongoose");
const { createTokenForUser } = require('../services/authentication');

//this is how we operate mongoose: we need a Schema and a model
const userSchema= new Schema({
    fullName: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required:true,
        unique: true,
    },
    salt:{
        type: String,
    },
    password: {
        type:String,
        required: true,
    },
    profileImageURL:{
        type:String,
        default: '/images/default.png'
    },
    role: {
        type: String,
        enum: ["USER", "ADMIN"],
        default: "USER",
    },
},
    {timestamps: true},
);

//1. before the user data is saved in mongoose, the password is hashed
userSchema.pre('save', function(next){
    const user= this;

    if(!user.isModified("password")) return;
    
    //2. now the following funcn will create an unique(hashed) password against the user provided password
    const salt= randomBytes(16).toString();
    const hashedPassword= createHmac("sha256", salt)
    .update(user.password)
    .digest("hex");

    this.salt= salt;
    this.password= hashedPassword;

    next();
});

//3.when user trys to signin, we will verify his password:
userSchema.static('matchpasswordAndGenerateToken', async function(email, password){
    const user = await this.findOne({email});
    if(!user) throw new Error('User not found!')
    const salt= user.salt;
    const hashedPassword= user.password;

    //now we will convert this password again to hashed to check if it matches or not
    const userProvidedHash= createHmac("sha256", salt)
    .update(password)
    .digest("hex");

    if(hashedPassword!= userProvidedHash) throw new Error('Incorrect password')

    const token= createTokenForUser(user);
    return token;

} )

const User= model('user', userSchema);

module.exports= User;
