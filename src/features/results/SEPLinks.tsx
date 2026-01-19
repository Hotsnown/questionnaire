import { PositionId } from '@/types/philosophical';
import { philosophicalPositions } from '@/data/philosophicalMapping';
import { Card } from '@/components/ui/Card';
import styles from './SEPLinks.module.css';

interface SEPLinksProps {
  positions: PositionId[];
}

export const SEPLinks = ({ positions }: SEPLinksProps) => {
  return (
    <Card>
      <div className={styles.container}>
        <h3 className={styles.title}>📚 Ressources Stanford Encyclopedia</h3>
        <div className={styles.links}>
          {positions.map((posId) => {
            const position = philosophicalPositions[posId];
            if (!position) return null;

            return (
              <a
                key={posId}
                href={position.sepUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                <span className={styles.linkId}>{posId}</span>
                <span className={styles.linkName}>{position.name}</span>
                <span className={styles.linkArrow}>→</span>
              </a>
            );
          })}
        </div>
      </div>
    </Card>
  );
};
