import { Vignette, OptionId } from '@/types/vignette';
import { Card } from '@/components/ui/Card';
import { VignetteOption } from './VignetteOption';
import { GlitchText } from '@/components/ui/GlitchText';
import styles from './VignetteCard.module.css';

interface VignetteCardProps {
  vignette: Vignette;
  selectedOption?: OptionId;
  onSelectOption: (optionId: OptionId) => void;
}

export const VignetteCard = ({ vignette, selectedOption, onSelectOption }: VignetteCardProps) => {
  return (
    <Card variant="highlight">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            <GlitchText intensity="low">{vignette.title}</GlitchText>
          </h2>
          <p className={styles.test}>{vignette.test}</p>
        </div>

        <div className={styles.situation}>
          <p>{vignette.situation}</p>
        </div>

        <div className={styles.question}>
          <p>{vignette.question}</p>
        </div>

        <div className={styles.options}>
          {vignette.options.map((option) => (
            <VignetteOption
              key={option.id}
              option={option}
              isSelected={selectedOption === option.id}
              onSelect={() => onSelectOption(option.id)}
            />
          ))}
        </div>
      </div>
    </Card>
  );
};
