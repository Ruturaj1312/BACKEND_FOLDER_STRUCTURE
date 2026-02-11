import nodemailer from "nodemailer";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const imagePath = path.join(__dirname, "../assets/RuturajID.jpg");
const pdfPath = path.join(
  __dirname,
  "../assets/Ruturaj-Bhandari-Resume-2026.pdf",
);

//Sendore
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const mailoption = {
  from: "ruturaj3897@gmail.com",
  cc: "ruturajbhandri3897@gmail.com , ruturajbhandari13@gmail.com,anantsahu21456@gmail.com ",
  subject: "Hello ",
  text: "Hello from Node js",
  html: `
     <!DOCTYPE html>
    <html>
      <body style="margin:0;padding:0;font-family:Arial;background:#f4f6f8;">
        <table width="100%">
          <tr>
            <td align="center">
              <table width="600" style="background:#fff;margin:20px;padding:20px;border-radius:8px;">
                
                <tr>
                  <td style="text-align:center;">
                    <!-- IMAGE INSIDE EMAIL -->
                    <img src="cid:companylogo" width="120" />
                  </td>
                </tr>

                <tr>
                  <td>
                    <h2>Hello Ruturaj 👋</h2>
                    <p>This email contains:</p>
                    <ul>
                      <li>✔ GitHub link</li>
                      <li>✔ Image in mail body</li>
                      <li>✔ PDF attachment</li>
                    </ul>

                    <!-- GITHUB LINK -->
                    <a href="https://github.com/Ruturaj1312"
                       target="_blank"
                       style="display:inline-block;
                              padding:12px 24px;
                              background:#2563eb;
                              color:#ffffff;
                              text-decoration:none;
                              border-radius:6px;">
                      Visit GitHub Profile
                    </a>

                    <p style="margin-top:30px;">
                      Thanks,<br/>
                      <strong>Node Team</strong>
                    </p>
                  </td>
                </tr>

                <tr>
                  <td style="background:#f1f5f9;padding:10px;text-align:center;font-size:12px;">
                    © 2026 Node Mailer
                  </td>
                </tr>

              </table>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `,
  attachments: [
    {
      filename: "RuturajID.jpg",
      path: imagePath,
      cid: "companylogo",
    },
    {
      filename: "Ruturaj-Bhandari-Resume-2026.pdf",
      path: pdfPath,
    },
  ],
};

// transporter.sendMail(mailoption, (err) => {
//   if (err) {
//     console.log("Something went wrong", err);
//   } else {
//     console.log("Email sent successfully 🎊🎉✨🧨");
//   }
// });

export const sendMail = async () => {
  try {
    transporter.sendMail(mailoption);
    console.log("Email send successfully...✨🎇🎉🎊🎈");
  } catch (error) {
    console.log("Something went wrong 🧨🧨🧨🧨", error);
  }
};
