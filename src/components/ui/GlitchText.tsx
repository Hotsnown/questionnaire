import { ReactNode } from 'react';
import styles from './GlitchText.module.css';

interface GlitchTextProps {
  children: ReactNode;
  intensity?: 'low' | 'medium' | 'high';
  continuous?: boolean;
}

export const GlitchText = ({ children, intensity = 'medium', continuous = false }: GlitchTextProps) => {
  return (
    <span
      className={`${styles.glitch} ${styles[intensity]} ${continuous ? styles.continuous : ''}`}
      data-text={children}
    >
      {children}
    </span>
  );
};
