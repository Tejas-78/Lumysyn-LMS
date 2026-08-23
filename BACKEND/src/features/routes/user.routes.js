import express from "express";
import { register,login,getCurrentUser,logout } from "../controllers/user.controllers.js";
import { registerValidationRules,validate } from "../middlewares/register.validation.middleware.js";
import { loginValidator,loginValidate } from "../middlewares/login.validation.middleware.js";


const router = express.Router();

// The rule function runs first, followed by the verification middleware
router.post("/signup", registerValidationRules(), validate, register);
router.post(
    "/signin",
    
    loginValidate,
    login
);

router.get(
  "/me",
  loginValidate,
  getCurrentUser
);

router.post("/logout", logout);

export default router;
