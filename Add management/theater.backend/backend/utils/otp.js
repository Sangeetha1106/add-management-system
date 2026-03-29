/**
 * OTP Utility
 * Purpose: Handle generation and verification of One-Time Passwords
 * Provides secure OTP generation for email and SMS-based authentication
 */

/**
 * Generate a random OTP
 * @param {number} length - Length of OTP (default: 6)
 * @return {string} Generated OTP
 */
const generateOTP = (length = 6) => {
    const digits = '0123456789';
    let otp = '';
    for (let i = 0; i < length; i++) {
        otp += digits.charAt(Math.floor(Math.random() * 10));
    }
    return otp;
};

/**
 * Generate OTP with expiry
 * @param {number} length - Length of OTP (default: 6)
 * @param {number} expiryMinutes - OTP expiry time in minutes (default: 5)
 * @return {Object} Object containing OTP and expiry timestamp
 */
const generateOTPWithExpiry = (length = 6, expiryMinutes = 5) => {
    const otp = generateOTP(length);
    const expiryTime = new Date();
    expiryTime.setMinutes(expiryTime.getMinutes() + expiryMinutes);

    return {
        otp,
        expiryTime: expiryTime.getTime(),
    };
};

/**
 * Verify OTP validity
 * @param {string} otp - OTP to verify
 * @param {number} expiryTime - Expiry timestamp of OTP
 * @return {boolean} True if OTP is still valid
 */
const isOTPValid = (otp, expiryTime) => {
    if (!otp || !expiryTime) {
        return false;
    }

    const currentTime = new Date().getTime();
    return currentTime <= expiryTime;
};

/**
 * Send OTP via email (placeholder - implement with mail service)
 * @async
 * @param {string} email - Recipient email
 * @param {string} otp - OTP to send
 * @return {Promise<boolean>} Success status
 */
const sendOTPViaEmail = async (email, otp) => {
    try {
        // TODO: Implement email sending logic using nodemailer or similar service
        console.log(`OTP ${otp} sent to ${email}`);
        return true;
    } catch (error) {
        console.error(`Error sending OTP: ${error.message}`);
        return false;
    }
};

/**
 * Send OTP via SMS (placeholder - implement with SMS service)
 * @async
 * @param {string} phone - Recipient phone number
 * @param {string} otp - OTP to send
 * @return {Promise<boolean>} Success status
 */
const sendOTPViaSMS = async (phone, otp) => {
    try {
        // TODO: Implement SMS sending logic using Twilio or similar service
        console.log(`OTP ${otp} sent to ${phone}`);
        return true;
    } catch (error) {
        console.error(`Error sending OTP: ${error.message}`);
        return false;
    }
};

module.exports = {
    generateOTP,
    generateOTPWithExpiry,
    isOTPValid,
    sendOTPViaEmail,
    sendOTPViaSMS,
};
