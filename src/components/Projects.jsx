import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

const projects = [
  {
    title: 'FinSync',
    subtitle: 'SaaS Landing Page',
    description:
      'AI-powered finance dashboard landing page with interactive charts, pricing tiers, testimonials, FAQ, and contact form. Dark theme with smooth animations.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Recharts'],
    live: 'https://finsync-saas-landing.vercel.app/',
    github: 'https://github.com/Mahesh-Bhat04/finsync-saas-landing',
    gradient: 'from-indigo-500/20 to-violet-500/20',
  },
  {
    title: 'CRM Dashboard',
    subtitle: 'Admin Panel',
    description:
      'Full CRM dashboard with authentication, contacts & deals management, analytics charts, activity feed, and dark mode. Complete CRUD with real database.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Clerk', 'Supabase', 'Recharts'],
    live: 'https://crm-dashboard-alpha-vert.vercel.app/',
    github: 'https://github.com/Mahesh-Bhat04/crm-dashboard',
    gradient: 'from-emerald-500/20 to-teal-500/20',
  },
  {
    title: 'Bright Smile Dental',
    subtitle: 'Business Website',
    description:
      'Professional dental clinic website with services listing, team profiles, image gallery with lightbox, testimonial carousel, and booking form.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'React Router'],
    live: 'https://brightsmile-dental-website-one.vercel.app/',
    github: 'https://github.com/Mahesh-Bhat04/brightsmile-dental-website',
    gradient: 'from-sky-500/20 to-cyan-500/20',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-accent-light uppercase tracking-wider">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-4">
            Featured Projects
          </h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            Modern, responsive applications built with the latest technologies.
            Each project is deployed live and open source.
          </p>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative bg-surface border border-border rounded-2xl overflow-hidden hover:border-border-hover transition-all duration-300"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative p-8 md:p-10">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                  <div className="flex-1">
                    <span className="text-xs font-medium text-accent-light uppercase tracking-wider">
                      {project.subtitle}
                    </span>
                    <h3 className="text-2xl font-bold mt-1 mb-3">{project.title}</h3>
                    <p className="text-text-muted leading-relaxed mb-5 max-w-xl">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="px-3 py-1 text-xs font-medium text-text-muted bg-surface-alt border border-border rounded-full"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-3 md:pt-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-text-muted hover:text-text border border-border hover:border-border-hover rounded-xl transition-colors"
                    >
                      <FaGithub size={16} />
                      Code
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2.5 text-sm bg-accent hover:bg-accent-glow text-white rounded-xl transition-colors"
                    >
                      <ExternalLink size={16} />
                      Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
