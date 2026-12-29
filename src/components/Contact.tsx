import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { Mail, Globe, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import emailjs from "@emailjs/browser";
import { track } from "@vercel/analytics/react";
import { revealVariants, staggerItemVariants, staggerVariants } from "@/lib/motion";

const EMAILJS_SERVICE_ID = "service_3wygfvk";
const EMAILJS_TEMPLATE_ID = "template_mjjev05";
const EMAILJS_PUBLIC_KEY = "yuQOwu-vHwA_ZTenq";

interface FormStatus {
  type: "success" | "error";
  message: string;
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<FormStatus | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const lightY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setStatus({
        type: "error",
        message: "Please fill in your name, email address, and message.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    if (message.length < 10) {
      setStatus({
        type: "error",
        message: "Please write a message of at least 10 characters.",
      });
      return;
    }

    track("contact_click", { method: "form" });
    setIsSending(true);
    setStatus(null);

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        form,
        EMAILJS_PUBLIC_KEY
      );
      setStatus({
        type: "success",
        message: "Thank you — your message has been sent successfully.",
      });
      form.reset();
    } catch (error) {
      console.error("EmailJS submission failed:", error);
      setStatus({
        type: "error",
        message:
          "Unable to send your message right now. Please try again or email me directly at 05shreyaas@gmail.com.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="py-20 md:py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          variants={revealVariants}
          viewport={{ once: true, margin: "-70px" }}
          className="contact-panel surface-card rounded-2xl p-6 sm:p-10 lg:p-12"
        >
          <motion.div
            aria-hidden="true"
            style={{ y: lightY }}
            className="absolute -right-20 -top-20 w-72 h-72 rounded-full border border-primary/10 pointer-events-none"
          />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Contact Information */}
            <div className="lg:col-span-5">
              <SectionHeading
                title="Contact"
                subtitle="Open to roles, research collaborations, academic inquiries, and project discussions."
              />

              <motion.ul
                initial="hidden"
                whileInView="visible"
                variants={staggerVariants}
                viewport={{ once: true, margin: "-40px" }}
                className="space-y-4"
              >
                <motion.li variants={staggerItemVariants}>
                  <motion.a
                    whileHover={{ x: 4 }}
                    href="mailto:05shreyaas@gmail.com"
                    onClick={() => track("contact_click", { method: "email" })}
                    className="flex items-center gap-4 p-3 rounded-xl border border-transparent hover:border-border hover:bg-muted/60 transition-colors group"
                  >
                    <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Email
                      </p>
                      <p className="text-sm sm:text-base font-medium text-foreground group-hover:text-primary transition-colors break-all">
                        05shreyaas@gmail.com
                      </p>
                    </div>
                  </motion.a>
                </motion.li>

                <motion.li variants={staggerItemVariants}>
                  <motion.a
                    whileHover={{ x: 4 }}
                    href="https://www.linkedin.com/in/shreyaas0710/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("linkedin_click", { location: "contact" })}
                    className="flex items-center gap-4 p-3 rounded-xl border border-transparent hover:border-border hover:bg-muted/60 transition-colors group"
                  >
                    <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <FaLinkedin className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        LinkedIn
                      </p>
                      <p className="text-sm sm:text-base font-medium text-foreground group-hover:text-primary transition-colors break-all">
                        linkedin.com/in/shreyaas0710
                      </p>
                    </div>
                  </motion.a>
                </motion.li>

                <motion.li variants={staggerItemVariants}>
                  <motion.a
                    whileHover={{ x: 4 }}
                    href="https://github.com/Shreyaas0710"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("github_click", { location: "contact" })}
                    className="flex items-center gap-4 p-3 rounded-xl border border-transparent hover:border-border hover:bg-muted/60 transition-colors group"
                  >
                    <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <FaGithub className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        GitHub
                      </p>
                      <p className="text-sm sm:text-base font-medium text-foreground group-hover:text-primary transition-colors break-all">
                        github.com/Shreyaas0710
                      </p>
                    </div>
                  </motion.a>
                </motion.li>

                <motion.li variants={staggerItemVariants}>
                  <motion.a
                    whileHover={{ x: 4 }}
                    href="https://shreyaas-portfolio.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-3 rounded-xl border border-transparent hover:border-border hover:bg-muted/60 transition-colors group"
                  >
                    <div className="w-11 h-11 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Globe className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Portfolio
                      </p>
                      <p className="text-sm sm:text-base font-medium text-foreground group-hover:text-primary transition-colors break-all">
                        shreyaas-portfolio.vercel.app
                      </p>
                    </div>
                  </motion.a>
                </motion.li>
              </motion.ul>

              <p className="mt-6 text-xs text-muted-foreground leading-relaxed">
                Location: India • Response via email is typically fastest.
              </p>
            </div>

            {/* Contact Form */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              variants={revealVariants}
              viewport={{ once: true, margin: "-60px" }}
              className="lg:col-span-7 bg-muted/40 border border-border rounded-2xl p-6 sm:p-8"
            >
              <h3 className="text-xl sm:text-2xl font-display font-bold text-foreground mb-2">
                Send a Message
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                Messages are delivered directly via EmailJS. You can also reach out
                by email at any time.
              </p>

              <form ref={formRef} className="space-y-4" onSubmit={sendEmail} noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      className="w-full bg-card border border-border rounded-xl px-4 py-2.5 text-sm sm:text-base text-foreground placeholder:text-muted-foreground focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-foreground mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="w-full bg-card border border-border rounded-xl px-4 py-2.5 text-sm sm:text-base text-foreground placeholder:text-muted-foreground focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-foreground mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Write your message here..."
                    className="w-full bg-card border border-border rounded-xl px-4 py-2.5 text-sm sm:text-base text-foreground placeholder:text-muted-foreground focus:border-primary transition-colors resize-y"
                  />
                </div>

                {status && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`flex items-start gap-2.5 rounded-xl px-4 py-3 text-sm border ${
                      status.type === "success"
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300"
                        : "bg-destructive/10 border-destructive/30 text-destructive"
                    }`}
                  >
                    {status.type === "success" ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <span>{status.message}</span>
                  </div>
                )}

                <motion.button
                  type="submit"
                  disabled={isSending}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.985 }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm sm:text-base font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>{isSending ? "Sending..." : "Send Message"}</span>
                </motion.button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
