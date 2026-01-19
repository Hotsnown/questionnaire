import { Relationship } from '@/types/philosophical';
import { Card } from '@/components/ui/Card';
import styles from './ConflictExplanation.module.css';

interface ConflictExplanationProps {
  conflicts: Relationship[];  // Attack relationships
}

export const ConflictExplanation = ({ conflicts }: ConflictExplanationProps) => {
  if (conflicts.length === 0) {
    return (
      <Card>
        <div className={styles.noConflict}>
          <h3>Aucun conflit détecté</h3>
          <p>Vos positions philosophiques sont cohérentes entre elles.</p>
        </div>
      </Card>
    );
  }

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>⚠️ Conflits Détectés</h3>
      {conflicts.map((conflict) => (
        <Card key={`${conflict.from}-${conflict.to}`} variant="highlight">
          <div className={styles.conflict}>
            {conflict.name && (
              <div className={styles.conflictName}>{conflict.name}</div>
            )}
            <div className={styles.positions}>
              Positions: {conflict.from} ⚔️ {conflict.to}
            </div>
            {conflict.explanation && (
              <div className={styles.explanation}>
                {conflict.explanation}
              </div>
            )}
            {conflict.reference && (
              <div className={styles.reference}>
                Référence: {conflict.reference}
              </div>
            )}
            {conflict.sepUrl && (
              <a
                href={conflict.sepUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                En savoir plus sur Stanford Encyclopedia →
              </a>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
};
