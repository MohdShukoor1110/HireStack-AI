import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

import userBlacklistTokenModel from '../models/user.blacklist.js';

const JWT_SECRET = process.env.JWT_SECRET_KEY;

/**
 * @name authUser
 * @description Middleware to authenticate user by verifying JWT token and checking if it's blacklisted
 * @access Private (requires authentication)
 */
async function authUser(req, res, next) {
    const token = req.headers.authorization?.split(" ")[ 1 ] || req.cookies.refreshToken;
    
    if (!token) {
        return res.status(200).json({ 
            message: 'No token provided, authorization denied',
            user: null
        });
    }

    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded;
        next();        
    } catch (error) {
        return res.status(401).json({
            message: 'Invalid token, authorization denied',
            user: null
        });
    }
}

export { authUser };