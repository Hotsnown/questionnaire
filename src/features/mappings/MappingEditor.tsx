import { useState } from 'react';
import { Vignette } from '@/types/vignette';
import { PositionId } from '@/types/philosophical';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { PositionSelector } from './PositionSelector';
import { validateMapping } from '@/utils/mappingValidator';
import styles from './MappingEditor.module.css';

interface MappingEditorProps {
  vignette: Vignette;
  option1Positions: PositionId[];
  option2Positions: PositionId[];
  onSave: (option1: PositionId[], option2: PositionId[]) => void;
  onCancel: () => void;
}

export const MappingEditor = ({
  vignette,
  option1Positions,
  option2Positions,
  onSave,
  onCancel,
}: MappingEditorProps) => {
  const [option1, setOption1] = useState<PositionId[]>(option1Positions);
  const [option2, setOption2] = useState<PositionId[]>(option2Positions);
  const [errors, setErrors] = useState<string[]>([]);

  const handleSave = () => {
    // Validate both mappings
    const validation1 = validateMapping(vignette.id, vignette.options[0].id, option1);
    const validation2 = validateMapping(vignette.id, vignette.options[1].id, option2);

    const allErrors = [...validation1.errors, ...validation2.errors];

    if (allErrors.length > 0) {
      setErrors(allErrors);
      return;
    }

    setErrors([]);
    onSave(option1, option2);
  };

  return (
    <div className={styles.container}>
      <Card variant="highlight">
        <div className={styles.header}>
          <div className={styles.vignetteInfo}>
            <div className={styles.vignetteId}>{vignette.id}</div>
            <div className={styles.vignetteTitle}>{vignette.title}</div>
          </div>
        </div>

        <div className={styles.vignetteTest}>{vignette.test}</div>

        <div className={styles.mappings}>
          <div className={styles.optionSection}>
            <div className={styles.optionHeader}>
              <span className={styles.optionNumber}>{vignette.options[0].id}</span>
              <div className={styles.optionDetails}>
                <div className={styles.optionLabel}>{vignette.options[0].label}</div>
                <div className={styles.optionText}>{vignette.options[0].text}</div>
              </div>
            </div>
            <PositionSelector
              selectedPositions={option1}
              onChange={setOption1}
            />
          </div>

          <div className={styles.optionSection}>
            <div className={styles.optionHeader}>
              <span className={styles.optionNumber}>{vignette.options[1].id}</span>
              <div className={styles.optionDetails}>
                <div className={styles.optionLabel}>{vignette.options[1].label}</div>
                <div className={styles.optionText}>{vignette.options[1].text}</div>
              </div>
            </div>
            <PositionSelector
              selectedPositions={option2}
              onChange={setOption2}
            />
          </div>
        </div>

        {errors.length > 0 && (
          <div className={styles.errors}>
            {errors.map((error, index) => (
              <div key={index} className={styles.error}>
                ⚠️ {error}
              </div>
            ))}
          </div>
        )}

        <div className={styles.actions}>
          <Button variant="primary" onClick={handleSave}>
            Sauvegarder
          </Button>
          <Button variant="ghost" onClick={onCancel}>
            Annuler
          </Button>
        </div>
      </Card>
    </div>
  );
};
