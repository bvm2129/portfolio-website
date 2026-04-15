import { useContext, useRef } from "react"
import ToggleContext from "../../context/ToggleContext"
import { motion, useScroll, useTransform } from "framer-motion"
import "./index.css"

// const projects = [
//   { title: "AI Chatbot", desc: "Built using NLP + React" },
//   { title: "E-commerce App", desc: "Full-stack MERN project" },
//   { title: "Gesture Recognition", desc: "Computer Vision project" },
// ]

const About = () => {
    const { mode } = useContext(ToggleContext)

  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  // 🎯 Heading animation
  const blurValue = useTransform(scrollYProgress, [0, 8], ["blur(0px)", "blur(15px)"])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 9])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0])
    return (
        <section>
            <div className={mode ? 'light-sec-one' : 'dark-sec-one'}>
                <h1 className={mode ? 'about-head-light' : 'about-head-dark'}> About Me </h1>
                <p className={mode ? 'light-para': 'dark-para'}>I'm <span className={mode ? 'light-span': 'dark-span'}>Veda Manaswini V</span>. I'm an AI/ML engineer.</p>
                <p className={mode ? 'light-para' : 'dark-para'}>
                    I'm an enthusiast who enjoys building meaningful digital solutions.
                    I like working on projects that combine technology with real-world impact — whether it's creating intelligent systems or designing applications that solve everyday problems.
                    I'm especially interested in how AI can make life simpler and more accessible, and I enjoy exploring new tools and ideas in this space.
                    Currently, I'm focused on strengthening my skills in AI, machine learning, and full-stack development while building projects that reflect my learning.
                </p>
            </div>
            <div className="This is edu section."></div>
            <div className="projects" style={{height: '200vh'}}>
                {/* 🔥 Sticky Heading */}
                <motion.h1
                className="projects-heading"
                style={{
                    filter: blurValue,
                    opacity,
                    scale,
                }}
                >
                My Projects
                </motion.h1>
            </div>
        </section>
    )
}

export default About
