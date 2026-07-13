import nodemailer from 'nodemailer';


const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST || "sandbox.smtp.mailtrap.io",
  port: Number(process.env.MAIL_PORT) || 2525,
  auth: {
    user: process.env.MAIL_USER || "",
    pass: process.env.MAIL_PASS || ""
  }
});

export async function sendMail(to: string, subject: string, body: string) {
const info = await transporter.sendMail({
    from: '"Minha API de Fila" <api@meuportfolio.com>', 
    to: to,                                             
    subject: subject,                                   
    text: body,                                                                              
  });

  return info;
}