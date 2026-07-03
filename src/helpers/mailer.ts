import nodemailer from 'nodemailer';
import User from '../models/userModel';
import bcrypt from 'bcryptjs';

export const sendEmail = async ({email, emailType, userId}:any) => {
    try{
       const hashedToken = await bcrypt.hash(userId.toString(),10)
      if( emailType === "VERIFY"){
         await User.findByIdAndUpdate(userId,{verifyToken : hashedToken,verifyTokenExpiry : Date.now() + 3600000})}
        else if(emailType === "RESET"){
             await User.findByIdAndUpdate(userId,{forgotPasswordToken : hashedToken,forgotPasswordExpiry : Date.now() + 3600000})}
        const transport = nodemailer.createTransport({
            host: "sandbox.smtp.mailtrap.io",
            port: 2525,
            auth: {
                    user: "13dc34fe4e58bc",
                    pass: "9e48f6d288d05b"
        }
    })
    const mailOptions = {
        from : "Lordemperor@domain.com",
        to : email,
        subject : emailType === "VERIFY" ? "Verify your email" : "Reset your password",
        html : `<p>Click <a href="${process.env.domain}/verifyemail?token=${hashedToken}">here</a> to ${emailType === "VERIFY" ? "verify your email" : "reset your password"}</p>`

    }
    const mailResponse = await transport.sendMail(mailOptions)
    return mailResponse
    }catch(error : any){
        throw new Error(error.message)
    }
}


