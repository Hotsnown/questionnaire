import { Vignette } from '@/types/vignette';
import { PositionId } from '@/types/philosophical';
import { philosophicalPositions } from '@/data/philosophicalMapping';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import styles from './MappingCard.module.css';

interface MappingCardProps {
  vignette: Vignette;
  option1Positions: PositionId[];
  option2Positions: PositionId[];
  onEdit: () => void;
  onDelete: () => void;
}

export const MappingCard = ({
  vignette,
  option1Positions,
  option2Positions,
  onEdit,
  onDelete,
}: MappingCardProps) => {
  const renderPositions = (positions: PositionId[]) => {
    if (positions.length === 0) {
      return <span className={styles.empty}>Aucune position</span>;
    }

    return (
      <div className={styles.positions}>
        {positions.map(posId => (
          <div key={posId} className={styles.positionBadge}>
            <span className={styles.badgeId}>{posId}</span>
            <span className={styles.badgeName}>{philosophicalPositions[posId].name}</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <div className={styles.vignetteInfo}>
          <div className={styles.vignetteId}>{vignette.id}</div>
          <div className={styles.vignetteTitle}>{vignette.title}</div>
        </div>
        <div className={styles.actions}>
          <Button variant="primary" onClick={onEdit}>
            Éditer
          </Button>
          <Button variant="ghost" onClick={onDelete}>
            🗑️ Supprimer
          </Button>
        </div>
      </div>

      <div className={styles.mappings}>
        <div className={styles.optionMapping}>
          <div className={styles.optionLabel}>
            <span className={styles.optionNumber}>{vignette.options[0].id}</span>
            {vignette.options[0].label}
          </div>
          {renderPositions(option1Positions)}
        </div>

        <div className={styles.optionMapping}>
          <div className={styles.optionLabel}>
            <span className={styles.optionNumber}>{vignette.options[1].id}</span>
            {vignette.options[1].label}
          </div>
          {renderPositions(option2Positions)}
        </div>
      </div>
    </Card>
  );
};
