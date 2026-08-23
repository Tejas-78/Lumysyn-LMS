// ✅ FIX: Removed ,{comparePassword} from the import statement
import User from '../models/user.model.js';
import ApiError from '../../utils/apiError.js';
import { generateAccessToken } from './token.sevice.js';

export const registerUser = async (userData) => {
  const { fullName, email, password, role } = userData;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new ApiError(409, "Email already registered");
  }

  const createdUser = await User.create({
    fullName,
    email,
    password,
    role,
  });
  const user = await User.findById(createdUser._id).select("-password -__v");
  const token = generateAccessToken(user);

  return user;
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email }).select("+password");

  if (!user) {
    throw new ApiError(401, "Invalid email or password");
  }

  if (!user.isActive) {
    throw new ApiError(403, "Account has been disabled");
  }

  // ✅ FIX: Passed the 'password' variable instead of the whole 'user' object
  const isPasswordCorrect = await user.comparePassword(password);

  if (!isPasswordCorrect) {
    throw new ApiError(401, "Invalid email or password");
  }

  user.lastLogin = new Date();

  await user.save();

  const token = generateAccessToken(user);

  const loggedInUser = await User.findById(user._id);

  return {
    user: loggedInUser,
    token,
  };
};
