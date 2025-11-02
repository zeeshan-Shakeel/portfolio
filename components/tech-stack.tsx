"use client"

import { motion } from "framer-motion"
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiDocker,
  SiGithub,
} from "react-icons/si"

const technologies = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#000000" },
  { name: "Node.js", icon: SiNodedotjs, color: "#68A063" },
  { name: "Express.js", icon: SiExpress, color: "#90C53F" },
  { name: "MongoDB", icon: SiMongodb, color: "#13AA52" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#336791" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "CI/CD", icon: SiGithub, color: "#181717" },
]

export function TechStack() {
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
    <section className="py-20 px-4 md:px-8 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Tech Stack</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            I work with modern technologies to build scalable, performant applications
          </p>
        </motion.div>

        {/* Tech Grid with Hover Effects */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {technologies.map((tech) => {
            const IconComponent = tech.icon
            return (
              <motion.div
                key={tech.name}
                variants={itemVariants}
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="group"
              >
                <div className="glass dark:glass-dark p-6 rounded-xl flex flex-col items-center gap-3 cursor-pointer transition-all duration-300 hover:border-primary/50">
                  <motion.div className="relative" whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                    <IconComponent className="w-10 h-10 md:w-12 md:h-12" style={{ color: tech.color }} />
                    {/* Glow effect on hover */}
                    <div
                      className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur-lg"
                      style={{ backgroundColor: tech.color, filter: "blur(20px)" }}
                    />
                  </motion.div>
                  <span className="text-sm md:text-base font-semibold text-center group-hover:text-primary transition-colors">
                    {tech.name}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 pt-16 border-t border-border"
        >
          <h3 className="text-xl font-semibold mb-6">Other Skills</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[
              "TypeScript",
              "Tailwind CSS",
              "REST APIs",
              "GraphQL",
              "Authentication",
              "Git & GitHub",
              "AWS",
              "Responsive Design",
              "Performance Optimization",
            ].map((skill) => (
              <motion.div
                key={skill}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                viewport={{ once: true }}
                className="px-4 py-2 rounded-lg border border-border bg-card hover:bg-primary hover:text-primary-foreground transition-colors text-center text-sm font-medium"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
