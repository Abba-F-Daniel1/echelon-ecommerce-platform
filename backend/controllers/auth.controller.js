import User from '../models/user.model.js'
import bcryptjs from 'bcryptjs'
import { errorHandler } from '../utils/error.js';
import jwt from 'jsonwebtoken'
import nodemailer from 'nodemailer';
import crypto from 'crypto';
import TempUser from '../models/tempUser.model.js'; // Ensure TempUser model is defined for temporary storage

export const signup = async (req, res, next) => {
    const { username, email, password, country, category, number, businessName } = req.body;

    if (
            !username 
            || !email 
            || !password 
            || username === '' 
            || email === '' 
            || password === ''
        ) {
        return next(errorHandler(400, 'All fields are required'));
    }

    try {
        // Check if the username or email already exists
        const validUsername = await User.findOne({ username });
        if (validUsername) {
            return next(errorHandler(400, 'Username already exists'));
        }

        const validUser = await User.findOne({ email });
        if (validUser) {
            return next(errorHandler(400, 'Email already exists'));
        }

        // Hash the password
        const hashedPassword = bcryptjs.hashSync(password, 10);

        // Generate OTP
        const otp = crypto.randomInt(1000, 9999);
  
        // Save OTP and user data to the temporary user collection
        await TempUser.create({
            category,
            country,
            businessName,
            username,
            number,
            email,
            password: hashedPassword,
            otp,
            otpExpires: Date.now() + 10 * 60 * 1000 // Expires in 10 minutes
        });

        // Send OTP via email
        const transporter = nodemailer.createTransport({
            host: 'smtp.mail.yahoo.com',
            port: 465, // or 587
            secure: true, // true for 465, false for 587
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
            tls: {
                rejectUnauthorized: false,
            },
        });
    
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Verify your account',
            text: `Your verification code is ${otp}`
        };
    
        transporter.sendMail(mailOptions, (err) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ success: false, message: 'Error sending OTP' });
            }
    
            res.status(200).json({ success: true, message: 'OTP sent to your email' });
        });
    } catch (error) {
        next(error);
    }
};

export const signupAdmin = async (req, res, next) => {
    const { username, email, password, country, category, number, businessName } = req.body;

    if (
            !username 
            || !email 
            || !password 
            || username === '' 
            || email === '' 
            || password === ''
        ) {
        return next(errorHandler(400, 'All fields are required'));
    }

    try {
        // Check if the username or email already exists
        const validUsername = await User.findOne({ username });
        if (validUsername) {
            return next(errorHandler(400, 'Username already exists'));
        }

        const validUser = await User.findOne({ email });
        if (validUser) {
            return next(errorHandler(400, 'Email already exists'));
        }

        // Hash the password
        const hashedPassword = bcryptjs.hashSync(password, 10);

        // Generate OTP
        const otp = crypto.randomInt(1000, 9999);
  
        // Save OTP and user data to the temporary user collection
        await TempUser.create({
            category,
            country,
            businessName,
            username,
            number,
            email,
            isAdmin: true,
            password: hashedPassword,
            otp,
            otpExpires: Date.now() + 10 * 60 * 1000 // Expires in 10 minutes
        });

        // Send OTP via email
        const transporter = nodemailer.createTransport({
            host: 'smtp.mail.yahoo.com',
            port: 465, // or 587
            secure: true, // true for 465, false for 587
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
            tls: {
                rejectUnauthorized: false,
            },
        });
    
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Verify your account',
            text: `Your verification code is ${otp}`
        };
    
        transporter.sendMail(mailOptions, (err) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ success: false, message: 'Error sending OTP' });
            }
    
            res.status(200).json({ success: true, message: 'OTP sent to your email' });
        });
    } catch (error) {
        next(error);
    }
};

export const verifyOTP = async (req, res, next) => {
    const { email, code } = req.body;

    try {
        // Find the temporary user by email
        const tempUser = await TempUser.findOne({ email });

        if (!tempUser) {
            return res.status(400).json({ success: false, message: 'Invalid email or OTP' });
        }

        // Check if OTP is valid and not expired
        if (tempUser.otp !== code || tempUser.otpExpires < Date.now()) {
            return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
        }

        // Create the actual user and delete temporary user data
        await User.create({
            category: tempUser.category,
            country: tempUser.country,
            businessName: tempUser.businessName,
            username: tempUser.username,
            number: tempUser.number,
            email: tempUser.email,
            password: tempUser.password,
        });

        await TempUser.deleteOne({ email });

        res.status(200).json({ success: true, message: 'Verification successful, account created' });
    } catch (error) {
        next(error);
    }
};

export const verifyAdminOTP = async (req, res, next) => {
    const { email, code } = req.body;

    try {
        // Find the temporary user by email
        const tempUser = await TempUser.findOne({ email });

        if (!tempUser) {
            return res.status(400).json({ success: false, message: 'Invalid email or OTP' });
        }

        // Check if OTP is valid and not expired
        if (tempUser.otp !== code || tempUser.otpExpires < Date.now()) {
            return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
        }

        // Create the actual user and delete temporary user data
        await User.create({
            category: tempUser.category,
            country: tempUser.country,
            businessName: tempUser.businessName,
            username: tempUser.username,
            number: tempUser.number,
            email: tempUser.email,
            password: tempUser.password,
            isAdmin: true,
        });

        await TempUser.deleteOne({ email });

        res.status(200).json({ success: true, message: 'Verification successful, account created' });
    } catch (error) {
        next(error);
    }
};

export const resendOTP = async (req, res) => {
    const { email } = req.body;
  
    // Find the temp user
    const tempUser = await TempUser.findOne({ email });
    
    if (!tempUser) {
      return res.status(400).json({ success: false, message: 'No account found for this email' });
    }
  
    // Generate a new OTP and update expiration
    const otp = crypto.randomInt(1000, 9999);
    tempUser.otp = otp;
    tempUser.otpExpires = Date.now() + 10 * 60 * 1000;
    await tempUser.save();
  
    // Send the new OTP via email
    const transporter = nodemailer.createTransport({
        host: 'smtp.mail.yahoo.com',
        port: 465, // or 587
        secure: true, // true for 465, false for 587
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
        tls: {
            rejectUnauthorized: false,
        },
    });
  
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: 'Your new verification code',
      text: `Your new verification code is ${otp}`
    };
  
    transporter.sendMail(mailOptions, (err, info) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ success: false, message: 'Error resending OTP' });
      }
  
      res.status(200).json({ success: true, message: 'New OTP sent' });
    });
};

export const signin = async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password || email === '' || password === '') {
        next(errorHandler(400, 'All fields are required'));
    }

    try {
        const validUser = await User.findOne({ email });
        if (!validUser) {
            return next(errorHandler(404, 'Invalid credentials')); // Displayed message when email does exists
        }

        const validPassword = bcryptjs.compareSync(password, validUser.password);
        if (!validPassword) {
            return next(errorHandler(404, 'Invalid credentials')); // Displayed message when password is not correct
        }

        const token = jwt.sign(
            { id: validUser._id, isAdmin: validUser.isAdmin }, process.env.JWT_SECRET
        )

        const { password: pass, ...rest } = validUser._doc;

        res.status(200).cookie('access_token', token, {
            httpOnly: true,
        }).json(rest);

    } catch (error) {
        next(error);
    }
}

export const google = async (req, res, next) => {
    const { email, name, googlePhotoUrl } = req.body;

    try {
        const user = await User.findOne({ email });

        if (user) {
            const token = jwt.sign({ id: user._id, isAdmin: user.isAdmin }, process.env.JWT_SECRET);
            const { password, ...rest } = user._doc;

            res.status(200).cookie('access_token', token, {
                httpOnly: true,
            }).json(rest);

        } else {
            const generatedPassword = Math.random().toString(36).slice(-8) + Math.random().toString(36).slice(-8);
            const hashedPassword = bcryptjs.hashSync(generatedPassword, 10);
            
            const newUser = new User ({
                username: name.toLowerCase().split(' ').join('') + Math.random().toString(9).slice(-4),
                email,
                password: hashedPassword,
                profilePicture: googlePhotoUrl,
            });

            await newUser.save();
            const token = jwt.sign({ id: newUser._id, isAdmin: newUser.isAdmin }, process.env.JWT_SECRET);
            const { password, ...rest } = newUser._doc;
            res.status(200).cookie('access_token', token, {
                httpOnly: true,
            }).json(rest);
        }

    } catch (error) {
        next(error);
    }
}

export const facebook = async (req, res, next) => {
    const { email, name, facebookPhotoUrl } = req.body;
    console.log("Received data:", { email, name, facebookPhotoUrl }); // Log the received data

    try {
        const user = await User.findOne({ email });

        if (user) {
            const token = jwt.sign({ id: user._id, isAdmin: user.isAdmin }, process.env.JWT_SECRET);
            const { password, ...rest } = user._doc;

            res.status(200).cookie('access_token', token, {
                httpOnly: true,
            }).json(rest);
            
        } else {
            const generatedPassword = Math.random().toString(36).slice(-8);
            const hashedPassword = bcryptjs.hashSync(generatedPassword, 10);
            
            const newUser = new User ({
                username: name.toLowerCase().split(' ').join('') + Math.random().toString(9).slice(-4),
                email,
                password: hashedPassword,
                profilePicture: facebookPhotoUrl,
            });

            await newUser.save();
            const token = jwt.sign({ id: newUser._id, isAdmin: newUser.isAdmin }, process.env.JWT_SECRET);
            const { password, ...rest } = newUser._doc;

            res.status(200).cookie('access_token', token, {
                httpOnly: true,
            }).json(rest);
        }

    } catch (error) {
        console.error("Error in facebook auth:", error); // Log error
        next(error);
    }
};