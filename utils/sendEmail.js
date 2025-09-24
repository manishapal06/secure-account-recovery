const  nodemailer=require("nodemailer");
const sendEmail= async(options)=>{
    let transporter= nodemailer.createTransport({
        host:"smtp.ethereal.email",
        port:587,
        auth:{
            user : 'delta.roob@ethereal.email',
            pass : '1hsRaGzHf5jgBCBwMz',
        },
    });
    let info= await transporter.sendMail({
        from: ' "Secure API"<noreply@secure.com>',
        to:options.email,
        subject:options.subject,
        text: options.message,
    });
    console.log("Preview URL :" +nodemailer.getTestMessageUrl(info));
};
module.exports=sendEmail;