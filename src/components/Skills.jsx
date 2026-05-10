import { motion } from 'framer-motion'

const skillGroups = [
  {
    category: 'Frontend',
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Framer Motion', 'HTML/CSS'],
  },
  {
    category: 'Backend & Database',
    skills: ['Node.js', 'Firebase', 'Supabase', 'REST APIs'],
  },
  {
    category: 'Mobile',
    skills: ['Kotlin', 'Jetpack Compose', 'Android SDK', 'MVVM', 'Retrofit', 'Room DB'],
  },
  {
    category: 'Tools',
    skills: ['Git', 'GitHub', 'Vite', 'Vercel', 'VS Code', 'Figma'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-surface/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium text-accent-light uppercase tracking-wider">
            Tech Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-4">
            Skills & Technologies
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 bg-surface border border-border rounded-2xl"
            >
              <h3 className="text-sm font-semibold text-accent-light uppercase tracking-wider mb-4">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm text-text-muted bg-surface-alt border border-border rounded-lg hover:border-border-hover hover:text-text transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
