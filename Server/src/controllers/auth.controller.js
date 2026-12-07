import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from 'crypto';

import config from '../config/Config.js';

import { generateOtp, getOtpHtml } from '../Utils/Utils.js';
import { sendEmail } from '../services/email.service.js';

import userModel from '../models/user.model.js';
import otpModel from '../models/OTP.model.js';
import sessionModel from '../models/Session.model.js';
import userBlacklistTokenModel from '../models/user.blacklist.js';

/**
 * @name registerUserController
 * @description Register a new user, required fields: username, email, password
 * @route POST /api/register
 * @access Public
 */
async function registerController(req, res) {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    try {
        const existingUser = await userModel.findOne({ $or: [{ username }, { email }] });
        if (existingUser) {
            return res.status(409).json({ message: 'Username or email already exists' });
        }
    
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userModel.create({ 
            username, 
            email, 
            password: hashedPassword 
        });

        const otp = generateOtp();
        const html = getOtpHtml(otp, user.username);

        const otpHash = crypto.createHash("sha256").update(otp).digest("hex");

        await otpModel.create({
            email,
            user: user._id,
            otpHash
        })

        await sendEmail(email, "OTP Verification", `Your OTP code is ${otp}`, html)

        return res.status(201).json({ message: 'User registered successfully', user: {
            _id: user._id,
            username: user.username,
            email: user.email,
            verified: user.verified
        }});
    } catch (error) {
        console.error('Registration failed:', error);
        return res.status(500).json({ message: 'Error registering user' });
    }
}

/**
 * @name loginUserController
 * @description Login user, required fields: email, password
 * @route POST /api/login
 * @access Public
 */
async function loginController(req, res) {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Email and password are required' });
    }

    try {
        const user = await userModel.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        if (!user.verified) {
            return res.status(401).json({
                message: "Email not verified"
            })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);

        if (!isPasswordValid) {
            return res.status(400).json({ message: 'Incorrect password' });
        }

        const refreshToken = jwt.sign({
            id: user._id,
        }, config.JWT_SECRET_KEY, {
            expiresIn: "7d",
        })

        const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

        const loginSessionExpireDate  = new Date(
            Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days
        )

        const loginSession = await sessionModel.create({
            userId: user._id,
            refreshTokenHash,
            ip: req.ip,
            userAgent: req.headers["user-agent"],
            expireAt: loginSessionExpireDate
        })

        const accessToken = jwt.sign(
            { id: user._id, sessionId: loginSession._id },
            config.JWT_SECRET_KEY,
            { expiresIn: '10m' }
        );

        const isProduction = config.PRODUCTION === "production";

        res.cookie('refreshToken', refreshToken, {
            httpOnly: true,
            secure: isProduction,
            sameSite: isProduction ? "none" : "lax",
            path: "/",
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        });

        return res.status(200).json({ 
            message: 'User logged in successfully', 
            user: {
                _id: user._id,
                username: user.username,
                email: user.email
            },
            accessToken,
        });
    } catch (error) {
        return res.status(500).json({ message: 'Error logging in user'});
    }
    
}

/**
 * @name getMeController
 * @description Get current logged in user details
 * @route GET /api/me
 * @access Private (requires authentication)
 */
async function getMeController(req, res) {
    const token = req.headers.authorization?.split(" ")[ 1 ];

    if (!token) {
        return res.status(401).json({
            message: "Token not found"
        })
    };

    const decoded = jwt.verify(token, config.JWT_SECRET_KEY);

    const user = await userModel.findById(decoded.id)

    if (!user) {
        return res.status(200).json({
            message: "Need to Login first",
            user: null
        })
    }

    return res.status(200).json({
        message: 'User details retrieved successfully',
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    });
}

/**
 * @name logoutUserController
 * @description Logout user by blacklisting the token (for simplicity, we just clear the cookie here)
 * @route POST /api/logout
 * @access Public
 */
async function logoutController(req, res) {

    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        return res.status(401).json({
            message: "No refresh token found."
        })
    };

    const decoded = await jwt.verify(refreshToken, config.JWT_SECRET_KEY);

    const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

    const logoutSession = await sessionModel.findOne({
        refreshTokenHash,
        revoked: false
    });

    if (!logoutSession) {
        return res.status(401).json({
            message: "Invalid refresh token."
        })
    };

    const logoutSessionExpireDate = new Date(
        Date.now() + 60 * 60 * 1000 // 1 hr
    )

    logoutSession.revoked = true;
    logoutSession.expireAt = logoutSessionExpireDate
    await logoutSession.save();

    res.clearCookie("refreshToken");

    return res.status(200).json({
        message: "Logged Out Successfully."
    })
}

/**
 * @name logoutAllController
 * @description logout from all device's
 * @route GET /api/logout-all
 * @access Private (requires authentication)
 */
async function logoutAllController (req, res) {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        return res.status(401).json({
            message: "No refresh token found."
        })
    };

    const decoded = await jwt.verify(refreshToken, config.JWT_SECRET_KEY);

    const logoutSessionExpireDate = new Date(
        Date.now() + 60 * 60 * 1000 // 1 hr
    )

    await sessionModel.updateMany({
        userId: decoded.id,
        revoked: false
    }, {
        expireAt: logoutSessionExpireDate,
        revoked: true
    })

    res.clearCookie("refreshToken");

    return res.status(200).json({
        message: "Logged Out from all Device's Successfully."
    })
}

/**
 * @name refreshTokenController
 * @description Generate refresh token
 * @route GET /api/refresh-token
 * @access Private (requires authentication)
 */
async function refreshTokenController (req, res) {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        return res.status(401).json({
            message: "No refresh token found."
        })
    };

    const decoded = jwt.verify(refreshToken, config.JWT_SECRET_KEY);

    const refreshTokenHash = crypto.createHash("sha256").update(refreshToken).digest("hex");

    const refreshSession = await sessionModel.findOne({
        refreshTokenHash,
        revoked: false
    });

    if (!refreshSession) {
        return res.status(401).json({
            message: "Invalid refresh token."
        })
    };

    const accessToken = jwt.sign(
        { id: decoded.id }, 
        config.JWT_SECRET_KEY,
        { expiresIn: "10m" }
    );

    const newRefreshToken = jwt.sign(
        { id: decoded.id },
        config.JWT_SECRET_KEY,
        { expiresIn: "7d" }
    );

    const newRefreshTokenHash = crypto.createHash("sha256").update(newRefreshToken).digest("hex");

    const refreshTokenExpireDate = new Date(
        Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days
    )

    refreshSession.refreshTokenHash = newRefreshTokenHash;
    refreshSession.expireAt = refreshTokenExpireDate;
    await refreshSession.save();

    const isProduction = config.PRODUCTION === "production";

    res.cookie("refreshToken", newRefreshToken, {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
        path: "/",
        maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    })

    return res.status(200).json({
        message: "Access token refreshed Successfully",
        accessToken
    })
}

/**
 * @name verifyEmailController
 * @description Verification of Email via OTP
 * @route GET /api/verify-email
 * @access Public
 */
async function verifyEmailController (req, res) {
    const { otp, email } = req.body;

    const otpHash = crypto.createHash("sha256").update(otp).digest("hex");

    const otpDoc = await otpModel.findOne({
        email: email,
        otpHash: otpHash
    });

    if (!otpDoc) {
        return res.status(400).json({
            message: "Invalid OTP."
        })
    }

    const user = await userModel.findById(otpDoc.user);
    user.verified = true;
    await user.save();

    await otpModel.deleteMany({ 
        user: otpDoc.user 
    })

    return res.status(200).json({
        message: "Email verified Successfully",
        user: {
            username: user.username,
            email: user.email,
            verified: user.verified
        }
    })
}

export { 
    registerController,
    loginController,
    logoutController,
    getMeController,
    logoutAllController,
    refreshTokenController,
    verifyEmailController
};