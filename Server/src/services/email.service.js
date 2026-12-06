/* for localhost code: */

// import nodemailer from 'nodemailer';
// import config from '../config/Config.js';

// const transporter = nodemailer.createTransport({
//     service: 'gmail',
//     auth: {
//         type: 'OAuth2',
//         user: config.GOOGLE_USER,
//         clientId: config.GOOGLE_CLIENT_ID,
//         clientSecret: config.GOOGLE_CLIENT_SECRET,
//         refreshToken: config.GOOGLE_REFRESH_TOKEN
//     }
// })

// transporter.verify((error, success) => {
//     if (error) {
//         console.error('Error connecting to email server: ', error);
//     } else {
//         console.log('Email server is ready to send messages');
//     }
// })

// export const sendEmail = async (to, subject, text, html) => {
//     try {
//         const info = await transporter.sendMail({
//             from: `"HireStack AI" <${config.GOOGLE_USER}>`,
//             to,
//             subject,
//             text,
//             html
//         })

//         console.log('Message sent: %s', info.messageId);
//         console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
//     } catch (error) {
//         console.error('Error sending email:', error);
//     }
// }


/* for render code: */
import { Resend } from "resend";
import config from "../config/Config.js";

const resend = new Resend(config.RESEND_API_KEY);

export const sendEmail = async (to, subject, text, html) => {
    const { data, error } = await resend.emails.send({
        from: config.RESEND_FROM_EMAIL,
        to,
        subject,
        text,
        html
    });

    if (error) {
        throw new Error(`Failed to send email: ${error.message}`);
    }

    console.log("Email sent:", data);
    return data;
};