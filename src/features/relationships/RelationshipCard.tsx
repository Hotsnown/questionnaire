import { Relationship } from '@/types/philosophical';
import { philosophicalPositions } from '@/data/philosophicalMapping';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import styles from './RelationshipCard.module.css';

interface RelationshipCardProps {
  relationship: Relationship;
  onEdit: () => void;
  onDelete: () => void;
}

export const RelationshipCard = ({ relationship, onEdit, onDelete }: RelationshipCardProps) => {
  const fromPosition = philosophicalPositions[relationship.from];
  const toPosition = philosophicalPositions[relationship.to];

  const handleDelete = () => {
    if (confirm(`Êtes-vous sûr de vouloir supprimer cette relation ?`)) {
      onDelete();
    }
  };

  return (
    <Card className={styles.card}>
      <div className={styles.content}>
        <div className={styles.positions}>
          <div className={styles.positionBadge}>
            <span className={styles.badgeId}>{relationship.from}</span>
            <span className={styles.badgeName}>{fromPosition.name}</span>
          </div>

          <div className={styles.arrow}>
            <div className={`${styles.arrowLine} ${styles[relationship.type]}`}>
              →
            </div>
            <div className={`${styles.typeLabel} ${styles[relationship.type]}`}>
              {relationship.type === 'support' ? 'Support' : 'Attack'}
            </div>
          </div>

          <div className={styles.positionBadge}>
            <span className={styles.badgeId}>{relationship.to}</span>
            <span className={styles.badgeName}>{toPosition.name}</span>
          </div>
        </div>

        <div className={styles.metadata}>
          <div className={styles.strength}>
            <span className={styles.strengthLabel}>Force:</span>
            <div className={styles.strengthBar}>
              <div
                className={styles.strengthFill}
                style={{ width: `${relationship.strength * 100}%` }}
              />
            </div>
            <span className={styles.strengthValue}>{relationship.strength.toFixed(1)}</span>
          </div>
        </div>
      </div>

      <div className={styles.actions}>
        <Button variant="primary" onClick={onEdit}>
          Éditer
        </Button>
        <Button variant="ghost" onClick={handleDelete}>
          Supprimer
        </Button>
      </div>
    </Card>
  );
};
