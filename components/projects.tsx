"use client"

import { motion } from "framer-motion"
import { useState, useEffect } from "react"
import { ExternalLink, Github, Star } from "lucide-react"
import Link from "next/link"

interface GithubRepo {
  id: number
  name: string
  description: string
  url: string
  homepage?: string
  stargazers_count: number
  language?: string
  topics: string[]
}

export function Projects() {
  const [repos, setRepos] = useState<GithubRepo[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchGithubRepos = async () => {
      try {
        // Replace 'YOUR_USERNAME' with actual GitHub username
        const response = await fetch("https://api.github.com/users/YOUR_USERNAME/repos?sort=stars&per_page=6", {
          headers: {
            Accept: "application/vnd.github.v3+json",
          },
        })
        const data = await response.json()
        if (Array.isArray(data)) {
          setRepos(data)
        }
      } catch (error) {
        console.error("Failed to fetch repos:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchGithubRepos()
  }, [])

  // Fallback projects if GitHub fetch fails
  const fallbackProjects: GithubRepo[] = [
    {
      id: 1,
      name: "POS(Point of Sale)",
      description: "Full-stack POS with real-time inventory management and product Punching.",
      url: "#",
      homepage: "#",
      stargazers_count: 45,
      language: "TypeScript",
      topics: [ "nextjs", "postgresSql", "NodeJs","RBAC"],
    },
    {
      id: 2,
      name: "Rapid Co-Working",
      description: "Space Management Based Project for different Cities include community ,ticketGenerattion and staff management and Members analytics",
      url: "#",
      homepage: "#",
      stargazers_count: 32,
      language: "TypeScript",
      topics: ["NextJs", "websockets", "TanStackQuery", "CronJOB automation","Dockerize&DevOps"],
    },
    {
      id: 3,
      name: "Cozy Stay",
      description: "Cozy stay a Hotel and Villa booking PLatform with proper map functionallity ",
      url: "#",
      homepage: "#",
      stargazers_count: 28,
      language: "TypeScript",
      topics: ["Reactjs", "MongoAtlas", "Maptiler", "cloudinary","CI/CD pipelines"],
    },
  ]

  const displayProjects = repos.length > 0 ? repos.slice(0, 6) : fallbackProjects

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section id="projects" className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Featured Projects</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Explore some of my recent work showcasing full-stack development capabilities
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {(loading ? [1, 2, 3] : displayProjects).map((project, index) => (
            <motion.div key={project.id || index} variants={cardVariants} whileHover={{ y: -8 }} className="group">
              <div className="glass dark:glass-dark rounded-xl overflow-hidden h-full flex flex-col transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20">
                {/* Project Header */}
                <div className="p-6 flex-1 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-semibold group-hover:text-primary transition-colors flex-1 line-clamp-2">
                      {project.name}
                    </h3>
                    <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                      <Github className="w-5 h-5 text-muted-foreground" />
                    </motion.div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground line-clamp-3 flex-1">
                    {project.description || "No description available"}
                  </p>

                  {/* Topics/Tags */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {(project.topics || []).slice(0, 3).map((topic) => (
                      <span key={topic} className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary">
                        {topic}
                      </span>
                    ))}
                  </div>

                  {/* Language & Stars */}
                  <div className="flex items-center justify-between pt-2 text-xs text-muted-foreground border-t border-border">
                    <span>{project.language || "TypeScript"}</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      {project.stargazers_count}
                    </div>
                  </div>
                </div>

                {/* CTA Links */}
                <div className="p-6 pt-0 flex gap-3">
                  <Link href={project.url || "#"} target="_blank" rel="noopener noreferrer" className="flex-1">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:shadow-lg hover:shadow-primary/50 transition-shadow flex items-center justify-center gap-2"
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </motion.button>
                  </Link>
                  {project.homepage && (
                    <Link href={project.homepage} target="_blank" rel="noopener noreferrer" className="flex-1">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full px-4 py-2 rounded-lg border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary text-sm font-medium transition-colors flex items-center justify-center gap-2"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live
                      </motion.button>
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center pt-12"
        >
          <Link href="https://github.com/YOUR_USERNAME" target="_blank" rel="noopener noreferrer">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 rounded-lg border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary font-semibold transition-colors"
            >
              View All Projects on GitHub
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
