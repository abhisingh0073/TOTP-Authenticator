import { generateSecret, verifyToken } from "../services/totp.service.js"

const user = {
    email: "test@gmail.com",
    totpsecret: null,
}


const setUpAuthenticator = async(req, res, next) => {
  
    try{
        const{secret, qrcode} = await generateSecret(user.email);

        // this data will save in cache or database 
        user.totpsecret = secret;
        
        res.status(200).json({
            message: "Scan this qr code with authenticator app",
            qrCode: qrcode,
        })
    } catch(error){
        next(error);
    }
}



const verifyAuthenticator = (req, res, next) => {
  try {
    const { token } = req.body;


    console.log(token);
    const verified = verifyToken(user.totpsecret, token);

    if (!verified) {
      return res.status(401).json({
        message: "Invalid OTP",
      });
    }

    res.status(200).json({
      message: "Authentication successful",
    });
  } catch (error) {
    next(error);
  }
};


export {setUpAuthenticator, verifyAuthenticator}