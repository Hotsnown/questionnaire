import { Handle, Position, NodeProps } from '@xyflow/react';
import styles from './CustomNode.module.css';

export const CustomNode = ({ data }: NodeProps) => {
  return (
    <div className={`${styles.node} ${(data as any)?.hasConflict ? styles.conflict : ''}`}>
      <Handle type="target" position={Position.Top} className={styles.handle} />

      <div className={styles.content}>
        <div className={styles.id}>{(data as any)?.positionId}</div>
        <div className={styles.name}>{(data as any)?.name}</div>
      </div>

      <Handle type="source" position={Position.Bottom} className={styles.handle} />
    </div>
  );
};
