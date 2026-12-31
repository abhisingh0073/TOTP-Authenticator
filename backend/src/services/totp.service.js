import speakeasy from "speakeasy";
import QRCode from "qrcode";

// this function used to generate secret key
const generateSecret = async (email) => {
    const secret = speakeasy.generateSecret({
        name: `Website name (${email})`,
        issuer: "Website Name",
        length: 20,
    });
    
    // by using secret data generate qr code
    const qrcode = await QRCode.toDataURL(secret.otpauth_url);
    

    // send that data to frontend
    return {
        secret: secret.base32,
        qrcode
    }
}



// verify the otp
const verifyToken = (secret, token) => {
    return speakeasy.totp.verify({
        secret,
        encoding: "base32",
        token,
        window: 1
    })
}


export {generateSecret, verifyToken}