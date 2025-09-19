const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const connectDB = require("./connection");
const Login = require("./models/Login");

const createUser = async () =>{
    await connectDB();

    const hashedPassword = await bcrypt.hash("user@login", 10);
    const user = new Login({
        email:"user@gmail.com",
        password: hashedPassword,
        role: "user"});
        await user.save();
        console.log("✅ User created");
        process.exit();
};
createUser();