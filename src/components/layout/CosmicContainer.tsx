import { ReactNode } from 'react';
import styles from './CosmicContainer.module.css';

interface CosmicContainerProps {
  children: ReactNode;
  maxWidth?: 'mobile' | 'tablet' | 'desktop' | 'wide';
}

export const CosmicContainer = ({ children, maxWidth = 'desktop' }: CosmicContainerProps) => {
  return (
    <div className={`${styles.container} ${styles[maxWidth]}`}>
      <div className={styles.content}>
        {children}
      </div>
    </div>
  );
};
