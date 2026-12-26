import { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";
import SemiHeading from "../Shared/SemiHeading";
import BoxTwo from "../Shared/BoxTwo";
import { Reveal } from "../components/MotionPrimitives";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, company, email, message } = formData;
    const phoneNumber = "923103696838";

    const whatsappMessage = `
Hello Muhammad Zeeshan,

I found your portfolio and would like to discuss a project with you.

*Client Details:*

Name: ${name}
Company: ${company || "Not provided"}
Email: ${email}

*Project Message:*
${message}

Looking forward to hearing from you.
    `.trim();

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    setSubmitted(true);
    setFormData({
      name: "",
      company: "",
      email: "",
      message: "",
    });
  };

  const inputClasses =
    "w-full rounded-xl border border-[var(--green)] bg-white px-4 py-3 text-sm sm:text-base text-[var(--black)] placeholder:text-gray-400 transition-all duration-200 focus:border-[var(--black)] focus:outline-none focus:ring-2 focus:ring-[var(--green)]/40";

  return (
    <section
      id="contact"
      className="bg-[var(--white)] py-16 sm:py-20 px-5 sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Contact Information */}
          <Reveal>
            <SemiHeading h5="Contact" h2="let's work together !" />

            <p
              className="mt-3 text-sm sm:text-base text-[var(--black)]/80 max-w-md"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              I am currently available for work. Let&apos;s talk about your
              project.
            </p>

            <div className="mt-7 space-y-3">
              <BoxTwo
                icon={<Mail size={20} />}
                title="Email"
                value="mzeeshan151109@gmail.com"
                href="mailto:mzeeshan151109@gmail.com"
              />

              <BoxTwo
                icon={<MapPin size={20} />}
                title="Location"
                value="Karachi, Pakistan"
              />

              <BoxTwo
                icon={<Phone size={20} />}
                title="Phone"
                value="+92 3103696838"
                href="https://wa.me/923103696838"
              />
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="w-full rounded-2xl border border-gray-200 bg-white/70 p-5 sm:p-7 shadow-sm space-y-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="sr-only">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    autoComplete="name"
                    className={inputClasses}
                  />
                </div>

                <div>
                  <label htmlFor="company" className="sr-only">
                    Your Company Name
                  </label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your Company Name"
                    autoComplete="organization"
                    className={inputClasses}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="sr-only">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your Email"
                  required
                  autoComplete="email"
                  className={inputClasses}
                />
              </div>

              <div>
                <label htmlFor="message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Message"
                  rows={5}
                  required
                  className={`${inputClasses} resize-none`}
                />
              </div>

              {submitted && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-xl border border-[var(--green)] bg-[var(--green)]/15 px-4 py-2.5 text-sm font-medium text-[var(--black)]"
                >
                  <CheckCircle2 size={18} className="shrink-0 text-[var(--black)]" />
                  <span>Opening WhatsApp with your message details.</span>
                </div>
              )}

              <button
                type="submit"
                className="btn-green inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold uppercase tracking-wide transition-all duration-300 cursor-pointer active:scale-[0.98]"
              >
                Send Message
                <Send size={17} />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
