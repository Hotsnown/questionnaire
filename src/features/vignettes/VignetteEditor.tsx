import { useState } from 'react';
import { Vignette, OptionId } from '@/types/vignette';
import { validateVignette } from '@/utils/vignetteValidator';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import styles from './VignetteEditor.module.css';

interface VignetteEditorProps {
  vignette?: Vignette;
  onSave: (vignette: Vignette) => void;
  onCancel: () => void;
}

const createEmptyVignette = (): Vignette => {
  // Generate a unique ID based on timestamp
  const id = `V${Date.now().toString(36).toUpperCase()}`;
  return {
    id,
    title: '',
    test: '',
    situation: '',
    question: '',
    options: [
      { id: '1', label: 'Option 1', text: '' },
      { id: '2', label: 'Option 2', text: '' }
    ],
    variableIsolee: ''
  };
};

export const VignetteEditor = ({ vignette, onSave, onCancel }: VignetteEditorProps) => {
  const [editedVignette, setEditedVignette] = useState<Vignette>(vignette || createEmptyVignette());
  const [showPreview, setShowPreview] = useState(false);

  const errors = validateVignette(editedVignette);
  const isValid = errors.length === 0;

  const handleFieldChange = (field: keyof Vignette, value: string) => {
    setEditedVignette(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleOptionChange = (optionId: OptionId, field: 'label' | 'text', value: string) => {
    setEditedVignette(prev => ({
      ...prev,
      options: prev.options.map(opt =>
        opt.id === optionId ? { ...opt, [field]: value } : opt
      ) as [any, any]
    }));
  };

  const handleSave = () => {
    if (isValid) {
      onSave(editedVignette);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          {vignette ? `Édition de la Vignette ${editedVignette.id}` : 'Nouvelle Vignette'}
        </h2>
        <div className={styles.headerActions}>
          <Button variant="ghost" onClick={() => setShowPreview(!showPreview)}>
            {showPreview ? 'Mode Édition' : 'Prévisualiser'}
          </Button>
        </div>
      </div>

      {showPreview ? (
        <Card variant="highlight">
          <div className={styles.preview}>
            <h3 className={styles.previewTitle}>{editedVignette.title}</h3>
            <p className={styles.previewTest}>{editedVignette.test}</p>
            <p className={styles.previewSituation}>{editedVignette.situation}</p>
            <p className={styles.previewQuestion}>{editedVignette.question}</p>
            <div className={styles.previewOptions}>
              {editedVignette.options.map(opt => (
                <div key={opt.id} className={styles.previewOption}>
                  <strong>{opt.label}:</strong> {opt.text}
                </div>
              ))}
            </div>
          </div>
        </Card>
      ) : (
        <div className={styles.form}>
          <div className={styles.field}>
            <label className={styles.label}>Titre</label>
            <input
              type="text"
              className={styles.input}
              value={editedVignette.title}
              onChange={(e) => handleFieldChange('title', e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Test Philosophique</label>
            <input
              type="text"
              className={styles.input}
              value={editedVignette.test}
              onChange={(e) => handleFieldChange('test', e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Situation</label>
            <textarea
              className={styles.textarea}
              rows={6}
              value={editedVignette.situation}
              onChange={(e) => handleFieldChange('situation', e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Question</label>
            <textarea
              className={styles.textarea}
              rows={3}
              value={editedVignette.question}
              onChange={(e) => handleFieldChange('question', e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label}>Variable Isolée</label>
            <input
              type="text"
              className={styles.input}
              value={editedVignette.variableIsolee}
              onChange={(e) => handleFieldChange('variableIsolee', e.target.value)}
            />
          </div>

          <div className={styles.options}>
            {editedVignette.options.map((option, index) => (
              <Card key={option.id} className={styles.optionCard}>
                <h4 className={styles.optionTitle}>Option {index + 1}</h4>
                <div className={styles.field}>
                  <label className={styles.label}>Label</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={option.label}
                    onChange={(e) => handleOptionChange(option.id, 'label', e.target.value)}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Texte</label>
                  <textarea
                    className={styles.textarea}
                    rows={3}
                    value={option.text}
                    onChange={(e) => handleOptionChange(option.id, 'text', e.target.value)}
                  />
                </div>
              </Card>
            ))}
          </div>

          {errors.length > 0 && (
            <div className={styles.errors}>
              <h4 className={styles.errorsTitle}>Erreurs de validation :</h4>
              {errors.map((error, index) => (
                <div key={index} className={styles.error}>
                  {error.field}: {error.message}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className={styles.actions}>
        <Button variant="secondary" onClick={onCancel}>
          Annuler
        </Button>
        <Button variant="primary" onClick={handleSave} disabled={!isValid}>
          Sauvegarder
        </Button>
      </div>
    </div>
  );
};
