import express from "express";
const router = express.Router();
import User from "../Models/Data.js";
import { body, validationResult } from "express-validator";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

router.post(
  "/SignUp",
  [
    body("name").isString().isLength({ min: 4 }),
    body("password", "Password must be at least 6 characters").isLength({
      min: 6,
    }),
    body("email").isEmail(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }


    try {
      //encrypt the password
      const salt = await bcrypt.genSalt(10);
      const securePassword = await bcrypt.hash(req.body.password, salt);

      const newUser = await User.create({
        name: req.body.name,
        password: securePassword,
        email: req.body.email,
      });

      //generate the token
      const jwt_Secret = "ThisIsMySecret";
      const data = {
        user: { id: newUser._id },
      };
      const Token = jwt.sign(data, jwt_Secret);
      res.json({
        success: true,
        message: "user created successfully",

        authToken: Token,
      });
    } catch (error) {
      console.error(error.message);
      res.status(500).json({ success: false, error: "Internal Server Error" });
    }
  },
);

router.post(
  "/SignIn",
  [
    body("email").isEmail(),
    body("password", "Incorrect Password").isString().isLength({ min: 6 }),
  ],
  async (req, res) => {
    const error = validationResult(req);
    if (!error.isEmpty()) {
      return res.status(400).json({ success: false, error: error.array() });
    }
    const { email, password } = req.body;
    try {
      let user = await User.findOne({ email });
      if (!user) {
        return res.status(400).json({ sucess: false });
      }
      const isMatch = await bcrypt.compare(req.body.password,user.password)
      if(!isMatch){
        return res.status(400).json({
          success : false,
          message : "Incorrcet Credentials"
        })
      }
      const data = {
        user : {id:user._id}
      }
      const Token = jwt.sign(data,"ThisIsMySecret")
      res.json({
        success : true,
        message : "Logged in Successfully",
        authToken : Token
      })
     
    } catch (error) {
      console.log("error", error.message);
    }
  },
);

export default router;
