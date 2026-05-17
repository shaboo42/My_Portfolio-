// import { useState, useEffect } from "react";
// import useReveal from "../hooks/useReveal";
// import styles from "../styles/Contact.module.css";

// const INITIAL = { name: "", email: "", message: "" };
// const API = process.env.REACT_APP_API_URL || "";

// const contactItems = [
//   {
//     icon: <MailIcon />,
//     label: "Email",
//     value: "shabnam.islam.42@gmail.com",
//     href: "mailto:shabnam.islam.42@gmail.com",
//   },
//   {
//     icon: <PhoneIcon />,
//     label: "Phone",
//     value: "+91 787959165",
//     href: "tel:+91787959165",
//   },
//   {
//     icon: <LinkedInIcon />,
//     label: "LinkedIn",
//     value: "linkedin.com/in/shabnamislam",
//     href: "https://www.linkedin.com/in/shabnamislam/",
//   },
//   {
//     icon: <InstagramIcon />,
//     label: "Instagram",
//     value: "@shabbo_404",
//     href: "https://www.instagram.com/shabbo_404?igsh=MXF6ODIzbXo1anRjaw==",
//   },
//   {
//     icon: <PinIcon />,
//     label: "Location",
//     value: "Available Remotely",
//     href: null,
//   },
// ];

// export default function Contact() {
//   const leftRef  = useReveal();
//   const rightRef = useReveal({ delay: 150 });
//   const [form, setForm]     = useState(INITIAL);
//   const [status, setStatus] = useState(null);
//   const [errMsg, setErrMsg] = useState("");

//   // Ping server on mount to wake Render from cold start
//   useEffect(() => {
//     fetch(`${API}/api/health`).catch(() => {});
//   }, []);

//   const handleChange = (e) =>
//     setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setStatus("loading");
//     setErrMsg("");
//     try {
//       const res = await fetch(`${API}/api/contact`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });
//       const data = await res.json();
//       if (!res.ok) throw new Error(data.error || "Something went wrong.");
//       setStatus("success");
//       setForm(INITIAL);
//     } catch (err) {
//       setStatus("error");
//       setErrMsg(err.message);
//     }
//   };

//   return (
//     <section id="contact">
//       <div className="container">

//         {/* ── Section header (full width) ── */}
//         <div ref={leftRef} className="reveal">
//           <p className="section-label">Let's Talk</p>
//           <h2 className={styles.heading}>Get In Touch</h2>
//           <p className={styles.sub}>
//             Have a project in mind or want to discuss opportunities?
//             I'd love to hear from you.
//           </p>
//         </div>

//         {/* ── Two column grid ── */}
//         <div ref={rightRef} className={`reveal ${styles.split}`}>

//           {/* Left: contact items only */}
//           <ul className={styles.infoList}>
//             {contactItems.map(({ icon, label, value, href }) => (
//               <li key={label} className={styles.infoItem}>
//                 <span className={styles.infoIcon}>{icon}</span>
//                 <div className={styles.infoText}>
//                   <span className={styles.infoLabel}>{label}</span>
//                   {href ? (
//                     <a
//                       href={href}
//                       className={styles.infoValue}
//                       target={href.startsWith("http") ? "_blank" : undefined}
//                       rel="noreferrer"
//                     >
//                       {value}
//                     </a>
//                   ) : (
//                     <span className={styles.infoValue}>{value}</span>
//                   )}
//                 </div>
//               </li>
//             ))}
//           </ul>

//           {/* Right: form card */}
//           <div className={styles.right}>
//             <form className={styles.form} onSubmit={handleSubmit} noValidate>
//               <div className={styles.row}>
//                 <div className={styles.field}>
//                   <label htmlFor="name">Name</label>
//                   <input
//                     id="name" name="name" type="text"
//                     placeholder="Your name"
//                     value={form.name} onChange={handleChange} required
//                   />
//                 </div>
//                 <div className={styles.field}>
//                   <label htmlFor="email">Email</label>
//                   <input
//                     id="email" name="email" type="email"
//                     placeholder="your@email.com"
//                     value={form.email} onChange={handleChange} required
//                   />
//                 </div>
//               </div>

//               <div className={styles.field}>
//                 <label htmlFor="message">Message</label>
//                 <textarea
//                   id="message" name="message" rows={6}
//                   placeholder="Tell me about your project..."
//                   value={form.message} onChange={handleChange} required
//                 />
//               </div>

//               {status === "success" && (
//                 <p className={styles.success}>✓ Message sent! I'll get back to you soon.</p>
//               )}
//               {status === "error" && (
//                 <p className={styles.error}>✗ {errMsg}</p>
//               )}

//               <button type="submit" className={styles.submit} disabled={status === "loading"}>
//                 {status === "loading" ? "Sending..." : "Send Message →"}
//               </button>
//             </form>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }

// function MailIcon() {
//   return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>;
// }
// function PhoneIcon() {
//   return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>;
// }
// function LinkedInIcon() {
//   return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>;
// }
// function InstagramIcon() {
//   return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>;
// }
// function PinIcon() {
//   return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>;
// }
import { useState } from "react";
import useReveal from "../hooks/useReveal";
import styles from "../styles/Contact.module.css";

const INITIAL = { name: "", email: "", message: "" };

const contactItems = [
  {
    icon: <MailIcon />,
    label: "Email",
    value: "shabnam.islam.42@gmail.com",
    href: "mailto:shabnam.islam.42@gmail.com",
  },
  {
    icon: <PhoneIcon />,
    label: "Phone",
    value: "+91 787959165",
    href: "tel:+91787959165",
  },
  {
    icon: <LinkedInIcon />,
    label: "LinkedIn",
    value: "linkedin.com/in/shabnamislam",
    href: "https://www.linkedin.com/in/shabnamislam/",
  },
  {
    icon: <InstagramIcon />,
    label: "Instagram",
    value: "@shabbo_404",
    href: "https://www.instagram.com/shabbo_404?igsh=MXF6ODIzbXo1anRjaw==",
  },
  {
    icon: <PinIcon />,
    label: "Location",
    value: "Available Remotely",
    href: null,
  },
];

export default function Contact() {
  const leftRef  = useReveal();
  const rightRef = useReveal({ delay: 150 });
  const [form, setForm]     = useState(INITIAL);
  const [status, setStatus] = useState(null);
  const [errMsg, setErrMsg] = useState("");

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrMsg("");
    
    try {
      // Direct Web3Forms ke browser API par request (Bypassing Render)
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.REACT_APP_WEB3FORMS_ACCESS_KEY, // Tumhari active key
          name: form.name,
          email: form.email,
          message: form.message,
          subject: `New message from ${form.name} — Portfolio`
        }),
      });
      
      const data = await res.json();
      
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Something went wrong.");
      }
      
      setStatus("success");
      setForm(INITIAL);
    } catch (err) {
      setStatus("error");
      setErrMsg(err.message);
    }
  };

  return (
    <section id="contact">
      <div className="container">

        {/* ── Section header ── */}
        <div ref={leftRef} className="reveal">
          <p className="section-label">Let's Talk</p>
          <h2 className={styles.heading}>Get In Touch</h2>
          <p className={styles.sub}>
            Have a project in mind or want to discuss opportunities?
            I'd love to hear from you.
          </p>
        </div>

        {/* ── Two column grid ── */}
        <div ref={rightRef} className={`reveal ${styles.split}`}>

          {/* Left: contact items */}
          <ul className={styles.infoList}>
            {contactItems.map(({ icon, label, value, href }) => (
              <li key={label} className={styles.infoItem}>
                <span className={styles.infoIcon}>{icon}</span>
                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>{label}</span>
                  {href ? (
                    <a
                      href={href}
                      className={styles.infoValue}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className={styles.infoValue}>{value}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {/* Right: form card */}
          <div className={styles.right}>
            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              <div className={styles.row}>
                <div className={styles.field}>
                  <label htmlFor="name">Name</label>
                  <input
                    id="name" name="name" type="text"
                    placeholder="Your name"
                    value={form.name} onChange={handleChange} required
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor="email">Email</label>
                  <input
                    id="email" name="email" type="email"
                    placeholder="your@email.com"
                    value={form.email} onChange={handleChange} required
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="message">Message</label>
                <textarea
                  id="message" name="message" rows={6}
                  placeholder="Tell me about your project..."
                  value={form.message} onChange={handleChange} required
                />
              </div>

              {status === "success" && (
                <p className={styles.success}>✓ Message sent! I'll get back to you soon.</p>
              )}
              {status === "error" && (
                <p className={styles.error}>✗ {errMsg}</p>
              )}

              <button type="submit" className={styles.submit} disabled={status === "loading"}>
                {status === "loading" ? "Sending..." : "Send Message →"}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}

function MailIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>;
}
function PhoneIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>;
}
function LinkedInIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>;
}
function InstagramIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>;
}
function PinIcon() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>;
}