export interface ContextMode {
    mode: boolean;
    toggleMode: () => void;
}

export interface SkillBarProps {
  name: string;
  level: number;
}