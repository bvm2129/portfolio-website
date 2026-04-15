import './index.css'
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useContext } from 'react';
import ToggleContext from '../../context/ToggleContext';
import { useEffect } from 'react';
import SkillBar from "../SkillBar"

const skills = [
  { name: "Python", level: 90 },
  { name: "Aptitude", level: 80},
  { name: "AI & Machine Learning", level: 75 },
  { name: "React & Typescript", level: 87 },
  { name: "DSA", level: 60 },
  { name: "Communication Skills", level: 80},
  { name: "AWS & Networking Basics", level: 85},
];

gsap.registerPlugin(SplitText);

const Home = () => {
    const {mode} = useContext(ToggleContext)
    useEffect(() => {
        const split = new SplitText(".quote", {
        type: "chars"
        });

        gsap.from(split.chars, {
        delay: 0.3,
        x: 150,
        opacity: 0,
        duration: 0.8,
        ease: "power4",
        stagger: 0.04
        });

        return () => {
        split.revert(); // 🔥 important cleanup
        };
    }, []);
    return (
        <div className="main-head-container">
            <div className={mode ? "hero light-hero" : "hero dark-hero"}>
                <div className="quote">
                    <h3>Hi There!</h3>
                    <h1>I am a Developer.</h1>
                    <p>AI and ML engineer</p>
                    <p>"Code is poetry written for machines."</p>
                </div>
                <div className="photo">
                    <img src="https://res.cloudinary.com/dftb21yb0/image/upload/v1756188728/profile_pic_mziivm.jpg" alt="my-photo" />
                </div>
            </div>
            <div className={mode ? 'skills-section skills-section-light' : 'skills-section skills-section-dark'}>
                <h2 className={mode ? 'skill-heading' : 'skill-heading skill-heading-dark'}>My Skills</h2>

                {skills.map((skill, index) => (
                    <SkillBar
                    key={index}
                    name={skill.name}
                    level={skill.level}
                    />
                ))}
            </div>
        </div>
    )
}

export default Home