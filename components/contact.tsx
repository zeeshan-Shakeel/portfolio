"use client"

import type React from "react"

import { motion } from "framer-motion"
import { useState } from "react"
import { Send, Mail, Loader2, CheckCircle } from "lucide-react"
import emailjs from "@emailjs/browser"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")

  // Initialize EmailJS (replace with your public key)
  const initializeEmailJS = () => {
    if (!window.emailjs) {
      const script = document.createElement("script")
      script.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@3.12.1/dist/build/index.min.js"
      script.onload = () => {
        window.emailjs?.init("YOUR_PUBLIC_KEY_HERE")
      }
      document.head.appendChild(script)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    setErrorMessage("")

    try {
      initializeEmailJS()

      // Send email using EmailJS
      const response = await emailjs.send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: "zeeshan870078@gmail.com",
        },
        "YOUR_PUBLIC_KEY_HERE",
      )

      if (response.status === 200) {
        setStatus("success")
        setFormData({ name: "", email: "", subject: "", message: "" })
        // Reset success message after 5 seconds
        setTimeout(() => setStatus("idle"), 5000)
      }
    } catch (error) {
      console.error("Email error:", error)
      setStatus("error")
      setErrorMessage("Failed to send message. Please try again.")
      setTimeout(() => setStatus("idle"), 5000)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="contact" className="py-20 px-4 md:px-8 bg-muted/30">
      <div className="max-w-2xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Get in Touch</h2>
          <p className="text-muted-foreground">
            Have a project in mind? Let's collaborate and build something amazing together.
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          onSubmit={handleSubmit}
          className="glass dark:glass-dark rounded-xl p-8 space-y-6"
        >
          {/* Success/Error Messages */}
          {status === "success" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-600 dark:text-green-400 flex items-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              Message sent successfully! I'll get back to you soon.
            </motion.div>
          )}

          {status === "error" && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive"
            >
              {errorMessage}
            </motion.div>
          )}

          {/* Name Field */}
          <motion.div variants={itemVariants}>
            <label htmlFor="name" className="block text-sm font-medium mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg border border-border bg-card focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              placeholder="Your name"
            />
          </motion.div>

          {/* Email Field */}
          <motion.div variants={itemVariants}>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg border border-border bg-card focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              placeholder="your@email.com"
            />
          </motion.div>

          {/* Subject Field */}
          <motion.div variants={itemVariants}>
            <label htmlFor="subject" className="block text-sm font-medium mb-2">
              Subject
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 rounded-lg border border-border bg-card focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
              placeholder="Project inquiry"
            />
          </motion.div>

          {/* Message Field */}
          <motion.div variants={itemVariants}>
            <label htmlFor="message" className="block text-sm font-medium mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full px-4 py-2 rounded-lg border border-border bg-card focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none"
              placeholder="Tell me about your project..."
            />
          </motion.div>

          {/* Submit Button */}
          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={status === "loading"}
            className="w-full px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:shadow-lg hover:shadow-primary/50 transition-shadow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Send Message
              </>
            )}
          </motion.button>

          {/* Alternative Contact */}
          <motion.div
            variants={itemVariants}
            className="pt-6 border-t border-border text-center text-sm text-muted-foreground"
          >
            <p className="flex items-center justify-center gap-2">
              <Mail className="w-4 h-5" />
              Or email me directly at: <span className="font-medium text-foreground">zeeshan870078@gmail.com</span>
            </p>
          </motion.div>
        </motion.form>
      </div>
    </section>
  )
}
