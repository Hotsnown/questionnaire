import styles from './ProgressIndicator.module.css';

interface ProgressIndicatorProps {
  current: number;
  total: number;
}

export const ProgressIndicator = ({ current, total }: ProgressIndicatorProps) => {
  return (
    <div className={styles.container}>
      <span className={styles.text}>{current}/{total}</span>
      <div className={styles.bar}>
        <div
          className={styles.fill}
          style={{ width: `${(current / total) * 100}%` }}
        />
      </div>
    </div>
  );
};
