const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/user");

const authRouter = express.Router();

authRouter.post("/api/signup", async (req, res) => {
  try {
    const {fullName, email, password} = req.body;

    const existingEmail = await User.findOne({email});
    if (existingEmail) {
      return res.status(400).json({msg: "User with same email already exists"});
    } else {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      let user = new User({fullName, email, password:hashedPassword});
      user = await user.save();
      res.status(201).json(user);
    }
  } catch (error) {
    res.status(500).json({error: error.message});
  }
});

module.exports = authRouter;