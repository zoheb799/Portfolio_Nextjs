"use client";

import React, { useRef, useState, FormEvent, ChangeEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, Send } from "lucide-react";
import { fadeIn } from "../utils/motion";

type FormState = {
  name: string;
  email: string;
  message: string;
};

const Contact: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);

    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.location.href = `mailto:zohebuddin25@gmail.com?subject=${subject}&body=${body}`;

    setLoading(false);
    setSent(true);
  };

  return (
    <div className="contact-page">
      <motion.div
        variants={fadeIn("up", "spring", 0.1, 0.8)}
        initial="hidden"
        animate="show"
        className="contact-heading"
      >
        <p className="contact-kicker"><span />Start a conversation</p>
        <h2>Let&apos;s build something<br /><em>worth remembering.</em></h2>
      </motion.div>

      <div className="contact-layout">
        <motion.aside
          variants={fadeIn("left", "tween", 0.2, 0.8)}
          initial="hidden"
          animate="show"
          className="contact-details"
        >
          <p className="contact-status"><span />Available for select projects</p>
          <p className="contact-intro">
            Have a product, platform or ambitious idea? I&apos;d be glad to hear about it.
          </p>

          <div className="contact-links">
            <a href="mailto:zohebuddin25@gmail.com" className="contact-link">
              <span className="contact-link-icon"><Mail size={18} /></span>
              <span><small>Email</small><strong>zohebuddin25@gmail.com</strong></span>
              <ArrowUpRight size={18} />
            </a>
            <a href="https://github.com/zoheb799" target="_blank" rel="noreferrer" className="contact-link">
              <span className="contact-link-icon"><Github size={18} /></span>
              <span><small>GitHub</small><strong>github.com/zoheb799</strong></span>
              <ArrowUpRight size={18} />
            </a>
            <a href="https://www.linkedin.com/in/khaja-zoheb-uddin-b529701ba/" target="_blank" rel="noreferrer" className="contact-link">
              <span className="contact-link-icon"><Linkedin size={18} /></span>
              <span><small>LinkedIn</small><strong>Khaja Zoheb Uddin</strong></span>
              <ArrowUpRight size={18} />
            </a>
          </div>
        </motion.aside>

        <motion.div
          variants={fadeIn("right", "tween", 0.2, 0.8)}
          initial="hidden"
          animate="show"
          className="contact-form-shell"
        >
          <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
            <div className="contact-field-row">
              <label>
                <span>Name</span>
                <input
                  required
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  autoComplete="name"
                />
              </label>
              <label>
                <span>Email</span>
                <input
                  required
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@company.com"
                  autoComplete="email"
                />
              </label>
            </div>

            <label>
              <span>Project</span>
              <textarea
                required
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about the idea, timeline, or problem you're solving..."
                rows={7}
              />
            </label>

            <button type="submit" className="contact-submit" disabled={loading || !form.name || !form.email || !form.message}>
              <span>{loading ? "Opening email..." : sent ? "Email draft prepared" : "Send message"}</span>
              <Send size={17} />
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
