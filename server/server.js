// require("dotenv").config();
// const express    = require("express");
// const cors       = require("cors");
// const nodemailer = require("nodemailer");

// const app  = express();
// const PORT = process.env.PORT || 5000;

// const allowedOrigins = [
//   "http://localhost:3000",
//   process.env.CLIENT_URL,
// ].filter(Boolean);

// app.use(cors({
//   origin: (origin, callback) => {
//     // Allow requests with no origin (mobile apps, curl, etc)
//     if (!origin) return callback(null, true);
//     if (allowedOrigins.includes(origin)) return callback(null, true);
//     console.log("Blocked by CORS:", origin);
//     callback(new Error("Not allowed by CORS"));
//   },
//   methods: ["GET", "POST"],
//   credentials: true
// }));
// app.use(express.json());

// const transporter = nodemailer.createTransport({
//   host: "smtp.gmail.com",
//   // port: 587,
//   // secure: false,
//   port: 465,
//   secure: true,
//   auth: {
//     user: process.env.GMAIL_USER,
//     pass: process.env.GMAIL_APP_PASSWORD,
//   },
// });


// // Verify connection on startup
// transporter.verify((err) => {
//   if (err) console.error("SMTP connection error:", err.message);
//   else console.log("SMTP ready — emails will be delivered.");
// });

// // Health check — keeps Render awake
// app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// // ── Contact endpoint ──────────────────────────────────
// app.post("/api/contact", async (req, res) => {
//   const { name, email, message } = req.body;

//   if (!name || !email || !message) {
//     return res.status(400).json({ error: "All fields are required." });
//   }

//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   if (!emailRegex.test(email)) {
//     return res.status(400).json({ error: "Invalid email address." });
//   }

//   const mailOptions = {
//     from:    `"Portfolio Contact" <shabnam.islam.42@gmail.com>`,
//     to:      "shabnam.islam.42@gmail.com",
//     replyTo: email,
//     subject: `New message from ${name} — Portfolio`,
//     html: `
//       <div style="font-family:sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#f9f9f9;border-radius:8px;">
//         <h2 style="color:#ff004d;margin-bottom:4px;">New Contact Message</h2>
//         <p style="color:#666;font-size:13px;margin-bottom:24px;">Received via your portfolio contact form</p>
//         <table style="width:100%;border-collapse:collapse;">
//           <tr>
//             <td style="padding:10px 0;border-bottom:1px solid #eee;font-weight:600;color:#333;width:90px;">Name</td>
//             <td style="padding:10px 0;border-bottom:1px solid #eee;color:#555;">${name}</td>
//           </tr>
//           <tr>
//             <td style="padding:10px 0;border-bottom:1px solid #eee;font-weight:600;color:#333;">Email</td>
//             <td style="padding:10px 0;border-bottom:1px solid #eee;color:#555;">
//               <a href="mailto:${email}" style="color:#ff004d;">${email}</a>
//             </td>
//           </tr>
//           <tr>
//             <td style="padding:10px 0;font-weight:600;color:#333;vertical-align:top;">Message</td>
//             <td style="padding:10px 0;color:#555;white-space:pre-wrap;">${message}</td>
//           </tr>
//         </table>
//         <p style="margin-top:24px;font-size:12px;color:#aaa;">Hit Reply to respond directly to ${name}.</p>
//       </div>
//     `,
//   };

//   try {
//     await transporter.sendMail(mailOptions);
//     console.log(`Contact form submitted by ${name} <${email}>`);
//     res.status(200).json({ success: true, message: "Message received. I'll get back to you soon!" });
//   } catch (err) {
//     console.error("Email send error:", err.message, err.code, err.response);
//     res.status(500).json({ error: err.message });
//   }
// });

// app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
require("dotenv").config();
const express    = require("express");
const cors       = require("cors");

const app  = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = [
  "http://localhost:3000",
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    console.log("Blocked by CORS:", origin);
    callback(new Error("Not allowed by CORS"));
  },
  methods: ["GET", "POST"],
  credentials: true
}));
app.use(express.json());

// Health check (Jo tumhara Contact.jsx loading ke waqt ping karta hai)
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// ── Contact endpoint ──────────────────────────────────
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "All fields are required." });
  }

  try {
    // Render ke email port block ko bypass karne ke liye direct Web3Forms API call
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        access_key: process.env.WEB3FORMS_ACCESS_KEY, // <-- Jo key screen par aayi hai, use yahan double quotes ke andar daalo
        name: name,
        email: email,
        message: message,
        subject: `New message from ${name} — Portfolio`
      })
    });

    const data = await response.json();

    if (data.success) {
      console.log(`Email successfully routed via Web3Forms for ${name}`);
      res.status(200).json({ success: true, message: "Message received!" });
    } else {
      throw new Error(data.message || "Web3Forms API Error");
    }

  } catch (err) {
    console.error("Proxy Error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));