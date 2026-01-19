import { VignetteOption as VignetteOptionType } from '@/types/vignette';
import styles from './VignetteOption.module.css';

interface VignetteOptionProps {
  option: VignetteOptionType;
  isSelected: boolean;
  onSelect: () => void;
}

export const VignetteOption = ({ option, isSelected, onSelect }: VignetteOptionProps) => {
  return (
    <button
      className={`${styles.option} ${isSelected ? styles.selected : ''}`}
      onClick={onSelect}
      type="button"
    >
      <div className={styles.label}>{option.label}</div>
      <div className={styles.text}>{option.text}</div>
    </button>
  );
};
