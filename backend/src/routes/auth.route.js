const express = require('express')
const authController = require('../controllers/auth.controller')
const upload = require('../middlewares/cloudinary.middleware');


const authRouter = express.Router();

const handleRegistrationUploadError = (error, _req, res, next) => {
    if (error.code === "LIMIT_FILE_SIZE") {
        return res.status(413).json({ message: "Profile image must be 5 MB or smaller." });
    }

    if (error.code && error.code.startsWith("LIMIT_")) {
        return res.status(400).json({ message: "Invalid profile image upload." });
    }

    if (error.message === "only JPG, PNG and WEBP images are allowed.") {
        return res.status(400).json({ message: error.message });
    }

    return next(error);
};

authRouter.post(
    "/register",
    upload.single("profileImage"),
    authController.registerUser,
    handleRegistrationUploadError
);  //1

authRouter.post("/verify-email", authController.verifyEmail);  //2

authRouter.post("/login", authController.loginUser);   //3
authRouter.post("/admin-login", authController.loginAdmin);

authRouter.get("/get-me", authController.getMe);   //4

authRouter.post("/refresh-token", authController.refreshToken);  //5

authRouter.post("/logout", authController.logoutUser);     //6

authRouter.post("/forget-password", authController.forgetPassword);  //7

authRouter.post("/verify-otp", authController.verifyResetOtp);   //8

authRouter.post("/reset-password", authController.resetPassword);  //9

module.exports = authRouter;

// all tested