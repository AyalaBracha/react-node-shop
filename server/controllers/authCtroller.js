const jwt = require("jsonwebtoken")
const User = require("../models/usermodel")
const bcrypt = require("bcrypt")
const login = async (req, res) => {
    const {username, password } = req.body
    if (!username || !password) {
        return res.status(400).json({ message: "all filed are required" })
    }
    const foundUser = await User.findOne({ username: username }).lean()
    if (!foundUser || !foundUser.active) {
        return res.status(401).json({ message: "Unauthorized1" })
    }

    const mach = await bcrypt.compare(password, foundUser.password)
    if (!mach) {
        return res.status(401).json({ message: "Unauthorized2" })
    }
    const objUser = {
        _id: foundUser._id,
        username: foundUser.username,
        name: foundUser.name,
        email: foundUser.email,
        phone: foundUser.phone,
        roles:foundUser.roles
    }
    const token = jwt.sign(objUser, process.env.ACCESS_TOKEN_SECRET)
    res.json({token,objUser})
}

const register = async (req, res) => {
    debugger
    console.log("aaa");
    const { username, password, email, phone,name } = req.body
    if (!username || !password || !name || !email || !phone) {
        return res.status(400).json({ message: "all filed are required" })
    }
    console.log(username);
    const duplicateUser = await User.findOne({ username: username }).lean()
    if (duplicateUser) {
        return res.status(409).json({ message: "duplicate user" })
    }
    const hashedPwd = await bcrypt.hash(password, 10)

    const creatUser = await User.create({ username, password: hashedPwd, name, email, phone })
    if (creatUser) {
        return res.status(201).json({ message: `New user ${creatUser.username} created` })
    }
    else {
        return res.status(400).json({ message: "Invalid user received" })
    }
}
module.exports = { login, register }
