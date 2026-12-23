import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contact = () => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const emailAddress = "zameerhassanshah786@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(emailAddress);
    setCopied(true);
    toast.success("Email copied to clipboard!", {
      position: "top-right",
      autoClose: 2000,
      theme: "dark",
    });
    setTimeout(() => setCopied(false), 2500);
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    emailjs
      .sendForm(
        "service_g3o7tux",
        "template_5w16frm",
        form.current,
        "XZRU32dv53OPCCNt4"
      )
      .then(
        () => {
          setIsSending(false);
          form.current.reset();
          toast.success("Message sent successfully!", {
            position: "top-right",
            autoClose: 3000,
            theme: "dark",
          });
        },
        (error) => {
          setIsSending(false);
          console.error("Error sending message:", error);
          toast.error("Failed to send message. Please try again.", {
            position: "top-right",
            autoClose: 3000,
            theme: "dark",
          });
        }
      );
  };

  return (
    <section
      id="contact"
      className="py-24 px-[7vw] md:px-[7vw] lg:px-[14vw] font-sans relative"
    >
      <ToastContainer />

      <div className="max-w-5xl mx-auto">
        {/* Editorial Section Header */}
        <div className="mb-14">
          <span className="text-xs font-bold tracking-widest uppercase text-purple-400 bg-purple-500/10 border border-purple-500/30 px-4 py-1.5 rounded-full">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mt-5 leading-tight">
            Let&apos;s build something impactful.
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl text-base sm:text-lg leading-relaxed">
            Available for Full-Stack Software Engineering, Custom ERP
            development, Applied AI/ML roles, and international relocation or
            remote collaboration.
          </p>
        </div>

        {/* Two-Column Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Recruiter Info Cards (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Direct Email Card */}
            <div className="bg-[#110e1b]/90 border border-gray-800 hover:border-purple-500/50 rounded-2xl p-6 transition-all">
              <p className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-1">
                Direct Email
              </p>
              <p className="text-white font-semibold text-sm sm:text-base break-all">
                {emailAddress}
              </p>
              <div className="flex flex-wrap gap-3 mt-4">
                <a
                  href={`mailto:${emailAddress}`}
                  className="text-xs font-semibold px-3.5 py-2 rounded-lg bg-[#1e1830] text-purple-300 border border-purple-500/30 hover:bg-purple-600 hover:text-white transition-colors"
                >
                  Open Mail App 
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="text-xs font-semibold px-3.5 py-2 rounded-lg bg-gray-900 text-gray-300 border border-gray-700 hover:border-purple-500/50 hover:text-white transition-colors"
                >
                  {copied ? "Copied!" : "Copy Email"}
                </button>
              </div>
            </div>

            {/* Phone / WhatsApp Card */}
            <div className="bg-[#110e1b]/90 border border-gray-800 hover:border-purple-500/50 rounded-2xl p-6 transition-all">
              <p className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-1">
                Phone &amp; WhatsApp
              </p>
              <a
                href="https://wa.me"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white hover:text-purple-400 font-semibold text-base transition-colors"
              >
                +92 308 4650834
              </a>
              <p className="text-gray-400 text-xs mt-1">
                Available on WhatsApp & direct international call
              </p>
            </div>

            {/* Location & Profiles Card */}
            <div className="bg-[#110e1b]/90 border border-gray-800 hover:border-purple-500/50 rounded-2xl p-6 transition-all">
              <p className="text-xs font-bold uppercase tracking-wider text-purple-400 mb-1">
                Location &amp; Availability
              </p>
              <p className="text-white font-semibold text-base">
                Gujranwala, Pakistan
              </p>
              <p className="text-emerald-400 text-xs font-medium mt-1">
                ● Open to International Relocation & Remote Roles
              </p>

              <div className="flex gap-3 mt-4 pt-4 border-t border-gray-800/80">
                <a
                  href="https://www.linkedin.com/in/zameer-hassan-shah/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center text-xs font-semibold py-2 rounded-lg bg-gray-900 hover:bg-[#1e1830] text-gray-200 border border-gray-700 hover:border-purple-500/50 transition-colors"
                >
                  LinkedIn 
                </a>
                <a
                  href="https://github.com/145zameerhassanshah"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center text-xs font-semibold py-2 rounded-lg bg-gray-900 hover:bg-[#1e1830] text-gray-200 border border-gray-700 hover:border-purple-500/50 transition-colors"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#110e1b]/90 border border-gray-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
              Send a Direct Message
            </h3>
            <p className="text-gray-400 text-sm mb-6">
              Have a software project, technical role, or research inquiry? Fill
              out the form below and I will respond promptly.
            </p>

            <form
              ref={form}
              onSubmit={sendEmail}
              className="flex flex-col space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="user_name"
                    placeholder=" Enter your name"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[#08070f] text-white text-sm border border-gray-800 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="user_email"
                    placeholder="name@company.com"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[#08070f] text-white text-sm border border-gray-800 focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  placeholder="Job Opportunity / Project Discussion"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#08070f] text-white text-sm border border-gray-800 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5">
                  Message
                </label>
                <textarea
                  name="message"
                  placeholder="Write your message here..."
                  rows="5"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-[#08070f] text-white text-sm border border-gray-800 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="w-full bg-gradient-to-r from-[#8245ec] to-[#a855f7] hover:opacity-95 disabled:opacity-60 py-3.5 text-white text-sm sm:text-base font-bold rounded-xl shadow-lg shadow-purple-500/25 transition-all"
              >
                {isSending ? "Sending Message..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
