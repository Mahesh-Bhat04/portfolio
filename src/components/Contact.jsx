import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Send } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Contact() {
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    const form = e.target
    const data = new FormData(form)

    try {
      const res = await fetch('https://formspree.io/f/mrejorbp', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      })
      if (res.ok) {
        setStatus('sent')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-accent-light uppercase tracking-wider">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-4">
            Let's work together
          </h2>
          <p className="text-text-muted max-w-xl mx-auto">
            Have a project in mind? I'm currently available for freelance work.
            Send me a message and I'll get back to you quickly.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 space-y-6"
          >
            <div className="p-5 bg-surface border border-border rounded-2xl">
              <Mail size={20} className="text-accent-light mb-3" />
              <h3 className="font-semibold mb-1">Email</h3>
              <p className="text-sm text-text-muted">bhatmahesh0401@gmail.com</p>
            </div>

            <div className="p-5 bg-surface border border-border rounded-2xl">
              <h3 className="font-semibold mb-3">Connect</h3>
              <div className="flex gap-3">
                <a
                  href="https://github.com/Mahesh-Bhat04"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 text-sm text-text-muted hover:text-text border border-border hover:border-border-hover rounded-xl transition-colors"
                >
                  <FaGithub size={16} />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/mahesh-bhat-8b4960257/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 text-sm text-text-muted hover:text-text border border-border hover:border-border-hover rounded-xl transition-colors"
                >
                  <FaLinkedin size={16} />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit}
            className="md:col-span-3 p-6 bg-surface border border-border rounded-2xl space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Name"
                required
                className="w-full px-4 py-3 bg-surface-alt border border-border rounded-xl text-sm text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent transition-colors"
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                required
                className="w-full px-4 py-3 bg-surface-alt border border-border rounded-xl text-sm text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              className="w-full px-4 py-3 bg-surface-alt border border-border rounded-xl text-sm text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent transition-colors"
            />
            <textarea
              name="message"
              placeholder="Tell me about your project..."
              rows={5}
              required
              className="w-full px-4 py-3 bg-surface-alt border border-border rounded-xl text-sm text-text placeholder:text-text-muted/50 focus:outline-none focus:border-accent transition-colors resize-none"
            />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-accent hover:bg-accent-glow text-white font-medium rounded-xl transition-colors disabled:opacity-50"
            >
              <Send size={16} />
              {status === 'sending' ? 'Sending...' : status === 'sent' ? 'Sent!' : 'Send Message'}
            </button>
            {status === 'error' && (
              <p className="text-red-400 text-sm text-center">
                Something went wrong. Try again or email directly.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
