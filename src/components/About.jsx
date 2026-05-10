import { motion } from 'framer-motion'
import { Code2, Smartphone, Zap } from 'lucide-react'

const highlights = [
  {
    icon: Code2,
    title: 'Web Development',
    description:
      'Building responsive, modern websites and web apps with React, Next.js, and Tailwind CSS.',
  },
  {
    icon: Smartphone,
    title: 'Android Development',
    description:
      'Creating native Android apps with Kotlin, Jetpack Compose, and clean architecture.',
  },
  {
    icon: Zap,
    title: 'Fast Delivery',
    description:
      'Clean code, clear communication, and quick turnaround. I deliver on time, every time.',
  },
]

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-accent-light uppercase tracking-wider">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-4">
            Developer focused on results
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            I help startups and businesses build fast, responsive, and modern applications.
            I focus on writing clean code, meeting deadlines, and keeping communication clear.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 bg-surface border border-border rounded-2xl hover:border-border-hover transition-colors"
            >
              <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center mb-4">
                <item.icon size={24} className="text-accent-light" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
