import { useEffect, useRef, useState } from "react";
import type {SkillBarProps} from '../../types'
import './index.css'
import { useContext } from "react";
import ToggleContext from "../../context/ToggleContext";

const SkillBar: React.FC<SkillBarProps> = ({ name, level }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  const {mode} = useContext(ToggleContext)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  return (
    <div className="skill" ref={ref}>
      <div className={mode ? 'skill-header' : 'skill-header skill-header-dark'}>
        <span>{name}</span>
        <span>{level}%</span>
      </div>

      <div className={mode ? 'skill-bar' : 'skill-bar skill-bar-dark'}>
        <div
          className={mode ? 'skill-progress' : 'skill-progress skill-progress-dark'}
          style={{ width: visible ? `${level}%` : "0%" }}
        />
      </div>
    </div>
  );
};

export default SkillBar;