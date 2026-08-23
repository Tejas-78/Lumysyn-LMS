import { registerUser,loginUser } from "../repositories/user.repository.js";
import asyncHandler from "../../utils/asyncHandler.js";
import ApiResponse from "../../utils/ApiResponse.js";

export const register = asyncHandler(async (req, res) => {
  const user = await registerUser(req.body);

  return res.status(201).json(
    new ApiResponse(
      201,
      "User registered successfully",
      user
    )
  );
});

export const login = asyncHandler(async (req, res) => {

     const { token, user } = await loginUser(req.body);

    const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge:  24 * 60 * 60 * 1000,
};

return res
    .status(200)
    .cookie("token", token, cookieOptions)
    .json(
        new ApiResponse(
            200,
            "Login successful",
            {
                user,
            }
        )
    );

});

export const getCurrentUser = asyncHandler(async (req, res) => {
  return res.status(200).json(
    new ApiResponse(
      200,
      "Current user fetched successfully",
      {
        user: req.user,
      }
    )
  );
});

export const logout = asyncHandler(async (req, res) => {
  return res
    .clearCookie("token")
    .status(200)
    .json(
      new ApiResponse(
        200,
        "Logged out successfully"
      )
    );
});
