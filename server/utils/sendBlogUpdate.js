import Subscriber from './models/Subscriber.js';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const sendBlogUpdate = async () => {
  const subscribers = await Subscriber.find();
  const emails = subscribers.map(sub => sub.email);

  if (emails.length === 0) return;

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: emails.join(','),  // comma separated string
    subject: '📰 New Blog Posted!',
    html: `<h1>Check out our latest blog</h1><p><a href="https://your-blog-url.com">Visit site</a></p>`,
  };

  await transporter.sendMail(mailOptions);
};

export default sendBlogUpdate;
