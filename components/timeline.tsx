"use client"

import { motion } from "framer-motion"

const timelineEvents = [
  {
    year: "2024 - Present",
    title: "Junior Full-Stack Developer",
    company: "Your Company",
    description:
      "Working on full-stack web applications with React, Next.js, and Node.js. Implementing responsive UIs, building REST APIs, and managing databases.",
    highlights: [
      "Developed 5+ production-ready features",
      "Collaborated with senior developers on architecture decisions",
      "Improved application performance by 30%",
    ],
  },
 
]

export function Timeline() {
  return (
    <section className="py-20 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Experience</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            My journey as a full-stack developer with hands-on experience building scalable applications
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-12">
          {timelineEvents.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative"
            >
              {/* Timeline connector line (hidden on last item) */}
              {index < timelineEvents.length - 1 && (
                <div className="absolute left-8 top-24 w-1 h-20 bg-gradient-to-b from-primary via-primary/50 to-transparent" />
              )}

              <div className="flex gap-6 md:gap-8">
                {/* Timeline dot */}
                <motion.div whileHover={{ scale: 1.2 }} className="relative flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-primary" />
                  </div>
                </motion.div>

                {/* Content card */}
                <motion.div
                  whileHover={{ scale: 1.02, translateY: -5 }}
                  className="flex-1 glass dark:glass-dark p-6 md:p-8 rounded-xl border border-border/50"
                >
                  <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-3">
                    {event.year}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold mb-2">{event.title}</h3>
                  <p className="text-muted-foreground text-sm md:text-base mb-4">{event.company}</p>
                  <p className="text-foreground/80 mb-4">{event.description}</p>

                  {/* Highlights */}
                  <ul className="space-y-2">
                    {event.highlights.map((highlight, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: i * 0.1 }}
                        viewport={{ once: true }}
                        className="flex items-start gap-2 text-sm"
                      >
                        <span className="mt-1 w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                        <span>{highlight}</span>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
