import { PositionId } from '@/types/philosophical';
import { philosophicalPositions } from '@/data/philosophicalMapping';
import styles from './PositionSelector.module.css';

interface PositionSelectorProps {
  selectedPositions: PositionId[];
  onChange: (positions: PositionId[]) => void;
  label?: string;
}

const ALL_POSITIONS: PositionId[] = ['N1', 'N2', 'N3', 'N4', 'N5', 'N6'];

export const PositionSelector = ({ selectedPositions, onChange, label }: PositionSelectorProps) => {
  const handleToggle = (positionId: PositionId) => {
    if (selectedPositions.includes(positionId)) {
      onChange(selectedPositions.filter(p => p !== positionId));
    } else {
      onChange([...selectedPositions, positionId]);
    }
  };

  return (
    <div className={styles.container}>
      {label && <div className={styles.label}>{label}</div>}
      <div className={styles.checkboxes}>
        {ALL_POSITIONS.map((positionId) => {
          const position = philosophicalPositions[positionId];
          const isChecked = selectedPositions.includes(positionId);

          return (
            <label key={positionId} className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={isChecked}
                onChange={() => handleToggle(positionId)}
                className={styles.checkbox}
              />
              <span className={styles.positionId}>{positionId}</span>
              <span className={styles.positionName}>{position.name}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
};
