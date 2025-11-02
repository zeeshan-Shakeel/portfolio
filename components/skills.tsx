"use client"

import { motion } from "framer-motion"
import { SiPython } from "react-icons/si"
import { FiCode, FiUsers, FiTarget, FiMessageSquare } from "react-icons/fi"

const skillCategories = [
  {
    title: "Architecture & Patterns",
    skills: [
      { name: "System Design", icon: FiCode },
      { name: "MVC Architecture", icon: FiCode },
      { name: "Layered Architecture", icon: FiCode },
      { name: "Design Patterns", icon: FiCode },
    ],
  },
  {
    title: "AI & Development Tools",
    skills: [
      { name: "Cursor AI", icon: FiCode },
      { name: "Claude AI", icon: FiCode },
      { name: "Python", icon: SiPython },
      { name: "Code Generation", icon: FiCode },
    ],
  },
  {
    title: "Soft Skills",
    skills: [
      { name: "Adaptability", icon: FiTarget },
      { name: "Teamwork", icon: FiUsers },
      { name: "Problem Solving", icon: FiCode },
      { name: "Communication", icon: FiMessageSquare },
    ],
  },
]

export function Skills() {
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
    <section className="py-20 px-4 md:px-8 bg-muted/20">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Professional Skills</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Architecture expertise, modern development tools, and soft skills that make me an effective team member
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              className="glass dark:glass-dark p-8 rounded-xl border border-border/50"
            >
              <h3 className="text-xl font-bold mb-6 text-primary">{category.title}</h3>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-4"
              >
                {category.skills.map((skill) => {
                  const IconComponent = skill.icon
                  return (
                    <motion.div
                      key={skill.name}
                      variants={itemVariants}
                      whileHover={{ x: 8 }}
                      className="flex items-center gap-3 p-3 rounded-lg hover:bg-primary/10 transition-colors cursor-pointer"
                    >
                      <IconComponent className="w-5 h-5 text-accent flex-shrink-0" />
                      <span className="font-medium text-foreground/90">{skill.name}</span>
                    </motion.div>
                  )
                })}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Expertise Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
          className="mt-16 glass dark:glass-dark p-8 md:p-10 rounded-xl border border-primary/30 text-center"
        >
          <h3 className="text-2xl font-bold mb-4">Full-Stack Development Expertise</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Combining architectural knowledge with practical implementation skills, leveraging AI tools for efficient
            development, and bringing strong soft skills to collaborative team environments.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {["Frontend", "Backend", "Database", "DevOps", "System Design"].map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-semibold border border-accent/30"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
