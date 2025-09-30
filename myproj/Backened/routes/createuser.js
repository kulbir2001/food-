const express = require("express");
const router = express.Router();
const User = require("../models/user");
const { body, validationResult } = require("express-validator");
const jwt=require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const jwtSecret = "MYnameiskulbirsinghnicknamevicky";

router.post(
  "/createuser",
  [
    body("email", "incorrect email").isEmail(),
    body("password", "Galat eee").isLength({ min: 5 }),
    body("name", "try larger name").isLength({ min: 5 }),
  ],
  //.isAlphanumeric(),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const salt = await bcrypt.genSalt(10);
    let setPassword = await bcrypt.hash(req.body.password,salt);
    try {
      await User.create({
        name: req.body.name,
        password:setPassword,
        email: req.body.email,
        location: req.body.location,
      }).then(res.json({ success: true }));
      // res.json({ success: true });
    } catch (error) {
      console.log(error);
      res.json({ success: false });
    }
  }
);

router.post(
  "/loginuser",
  [
    body("email", "incorrect email").isEmail(),
    body("password", "Galat eee").isLength({ min: 5 }),
  ],

  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    let email = req.body.email;
    try {
      let userdata = await User.findOne({ email });
      if (!userdata) {
        return res
          .status(400)
          .json({ errors: " try Logging with correct details " });
        // res.json({ success: true });
      }
      const pwdCompare = await bcrypt.compare(req.body.password,userdata.password);
      if (!pwdCompare) {
        return res
          .status(400)
          .json({ errors: " try Logging with correct details " });
      }
      const data = {
        user:{
          id:userdata.id
        }
      }
      const authToken = jwt.sign(data,jwtSecret);
  
      return res.json({ success: true,authToken:authToken })
    } catch (error) {
      console.log(error);
      res.json({ success: false });
    }
  }
);
module.exports = router;
