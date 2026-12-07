import dotenv from 'dotenv';
dotenv.config();

if (!process.env.PORT) {
    throw new Error("Port is not defined in environment variables")
}

if (!process.env.MONGO_URI) {
    throw new Error("Mongo URI is not defined in environment variables")
}

if (!process.env.JWT_SECRET_KEY) {
    throw new Error("JWT Secret Key is not defined in environment variables")
}

if (!process.env.GOOGLE_GENAI_API_KEY) {
    throw new Error("Google's GenAI API Key is not defined in environment variables")
}

/* if (!process.env.GOOGLE_CLIENT_ID) {
    throw new Error("Client Id is not defined in environment variables")
} 

if (!process.env.GOOGLE_CLIENT_SECRET) {
    throw new Error("Client Secret is not defined in environment variables")
}

if (!process.env.GOOGLE_REFRESH_TOKEN) {
    throw new Error("Google Refresh Token is not defined in environment variables")
}

if (!process.env.GOOGLE_USER) {
    throw new Error("Google User is not defined in environment variables")
} */

if (!process.env.RESEND_API_KEY) {
    throw new Error("Resend API key is not defined in environment variables");
}

if (!process.env.RESEND_FROM_EMAIL) {
    throw new Error("Resend sender email is not defined in environment variables");
}

if (!process.env.PRODUCTION) {
    throw new Error("Resend sender email is not defined in environment variables");
}

const config = {
    PORT : process.env.PORT,
    MONGO_URI : process.env.MONGO_URI,
    JWT_SECRET_KEY : process.env.JWT_SECRET_KEY,
    GOOGLE_GENAI_API_KEY : process.env.GOOGLE_GENAI_API_KEY,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL,
    PRODUCTION: process.env.PRODUCTION

    /* GOOGLE_CLIENT_ID : process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET : process.env.GOOGLE_CLIENT_SECRET,
    GOOGLE_REFRESH_TOKEN : process.env.GOOGLE_REFRESH_TOKEN,
    GOOGLE_USER : process.env.GOOGLE_USER */
}

export default config;