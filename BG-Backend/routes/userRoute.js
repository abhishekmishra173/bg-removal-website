import express from 'express';
import { register, login, userCredits } from '../controllers/userController.js';
import userAuth from '../middleware/auth.js'; // You should have a middleware that verifies the token

const userRouter = express.Router();

userRouter.post('/register', register);
userRouter.post('/login', login);


userRouter.get('/credits', userAuth, userCredits); 

export default userRouter;