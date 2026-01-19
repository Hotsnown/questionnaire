import { useState } from 'react';
import { Relationship, PositionId, RelationType } from '@/types/philosophical';
import { philosophicalPositions } from '@/data/philosophicalMapping';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { RelationshipTypeToggle } from './RelationshipTypeToggle';
import { validateRelationship } from '@/utils/relationshipValidator';
import styles from './RelationshipEditor.module.css';

interface RelationshipEditorProps {
  relationship?: Relationship;
  existingRelationships: Relationship[];
  onSave: (relationship: Relationship) => void;
  onCancel: () => void;
}

const ALL_POSITIONS: PositionId[] = ['N1', 'N2', 'N3', 'N4', 'N5', 'N6'];

export const RelationshipEditor = ({
  relationship,
  existingRelationships,
  onSave,
  onCancel,
}: RelationshipEditorProps) => {
  const [from, setFrom] = useState<PositionId | ''>(relationship?.from || '');
  const [to, setTo] = useState<PositionId | ''>(relationship?.to || '');
  const [type, setType] = useState<RelationType>(relationship?.type || 'support');
  const [strength, setStrength] = useState(relationship?.strength ?? 0.5);
  const [errors, setErrors] = useState<string[]>([]);

  // Optional metadata for attack relationships (conflicts)
  const [name, setName] = useState(relationship?.name || '');
  const [explanation, setExplanation] = useState(relationship?.explanation || '');
  const [reference, setReference] = useState(relationship?.reference || '');
  const [sepUrl, setSepUrl] = useState(relationship?.sepUrl || '');

  const handleSave = () => {
    if (!from || !to) {
      setErrors(['Veuillez sélectionner les deux positions']);
      return;
    }

    const newRelationship: Relationship = {
      from,
      to,
      type,
      strength,
    };

    // Add optional metadata if provided (especially for attack relationships)
    if (name.trim()) newRelationship.name = name.trim();
    if (explanation.trim()) newRelationship.explanation = explanation.trim();
    if (reference.trim()) newRelationship.reference = reference.trim();
    if (sepUrl.trim()) newRelationship.sepUrl = sepUrl.trim();

    const validation = validateRelationship(newRelationship, existingRelationships);

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors([]);
    onSave(newRelationship);
  };

  return (
    <div className={styles.container}>
      <Card variant="highlight">
        <div className={styles.header}>
          <h3 className={styles.title}>
            {relationship ? 'Éditer la Relation' : 'Nouvelle Relation'}
          </h3>
        </div>

        <div className={styles.form}>
          <div className={styles.positionSelectors}>
            <div className={styles.field}>
              <label className={styles.label}>Position Source</label>
              <select
                value={from}
                onChange={(e) => setFrom(e.target.value as PositionId)}
                className={styles.select}
              >
                <option value="">-- Sélectionner --</option>
                {ALL_POSITIONS.map((posId) => (
                  <option key={posId} value={posId}>
                    {posId} - {philosophicalPositions[posId].name}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.arrow}>→</div>

            <div className={styles.field}>
              <label className={styles.label}>Position Cible</label>
              <select
                value={to}
                onChange={(e) => setTo(e.target.value as PositionId)}
                className={styles.select}
              >
                <option value="">-- Sélectionner --</option>
                {ALL_POSITIONS.map((posId) => (
                  <option key={posId} value={posId}>
                    {posId} - {philosophicalPositions[posId].name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <RelationshipTypeToggle type={type} onChange={setType} />

          <div className={styles.field}>
            <label className={styles.label}>
              Force de la Relation: {strength.toFixed(2)}
            </label>
            <div className={styles.sliderContainer}>
              <span className={styles.sliderLabel}>0.0</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={strength}
                onChange={(e) => setStrength(parseFloat(e.target.value))}
                className={styles.slider}
              />
              <span className={styles.sliderLabel}>1.0</span>
            </div>
            <div className={styles.hint}>
              Une force de 1.0 représente une relation très forte, 0.0 une relation très faible.
            </div>
          </div>

          {type === 'attack' && (
            <div className={styles.conflictMetadata}>
              <div className={styles.metadataHeader}>
                <h4 className={styles.metadataTitle}>Métadonnées du Conflit (optionnel)</h4>
                <p className={styles.metadataHint}>
                  Ces champs permettent de documenter le conflit philosophique
                </p>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Nom du Conflit</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="ex: Humeanisme vs Externalisme"
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Explication</label>
                <textarea
                  value={explanation}
                  onChange={(e) => setExplanation(e.target.value)}
                  placeholder="Expliquez pourquoi ces positions sont en conflit..."
                  className={styles.textarea}
                  rows={4}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Référence</label>
                <input
                  type="text"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  placeholder="ex: Hume, D. (1748). Enquiry Concerning Human Understanding"
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>URL Stanford Encyclopedia (optionnel)</label>
                <input
                  type="url"
                  value={sepUrl}
                  onChange={(e) => setSepUrl(e.target.value)}
                  placeholder="https://plato.stanford.edu/entries/..."
                  className={styles.input}
                />
              </div>
            </div>
          )}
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
