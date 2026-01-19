import { RelationType } from '@/types/philosophical';
import styles from './RelationshipTypeToggle.module.css';

interface RelationshipTypeToggleProps {
  type: RelationType;
  onChange: (type: RelationType) => void;
}

export const RelationshipTypeToggle = ({ type, onChange }: RelationshipTypeToggleProps) => {
  return (
    <div className={styles.container}>
      <label className={styles.label}>Type de Relation</label>
      <div className={styles.toggle}>
        <button
          type="button"
          className={`${styles.option} ${type === 'support' ? styles.active : ''} ${styles.support}`}
          onClick={() => onChange('support')}
        >
          ✓ Support
        </button>
        <button
          type="button"
          className={`${styles.option} ${type === 'attack' ? styles.active : ''} ${styles.attack}`}
          onClick={() => onChange('attack')}
        >
          ✗ Attack
        </button>
      </div>
    </div>
  );
};
