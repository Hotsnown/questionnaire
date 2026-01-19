import { useState } from 'react';
import { useQuestionnaireStore } from '@/store/questionnaireStore';
import { Relationship } from '@/types/philosophical';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { RelationshipCard } from './RelationshipCard';
import { RelationshipEditor } from './RelationshipEditor';
import { downloadRelationshipsJSON, importRelationshipsFromJSON } from '@/utils/relationshipPersistence';
import styles from './RelationshipEditorView.module.css';

export const RelationshipEditorView = () => {
  const {
    getActiveRelationships,
    saveRelationship,
    deleteRelationship,
    resetRelationships,
  } = useQuestionnaireStore();

  const [editingRelationship, setEditingRelationship] = useState<Relationship | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);

  const relationships = getActiveRelationships();

  const handleEdit = (relationship: Relationship) => {
    setEditingRelationship(relationship);
    setIsCreating(false);
  };

  const handleCreate = () => {
    setEditingRelationship(null);
    setIsCreating(true);
  };

  const handleSave = (relationship: Relationship) => {
    saveRelationship(relationship);
    setEditingRelationship(null);
    setIsCreating(false);
  };

  const handleCancel = () => {
    setEditingRelationship(null);
    setIsCreating(false);
  };

  const handleDelete = (from: string, to: string) => {
    deleteRelationship(from as any, to as any);
  };

  const handleExport = () => {
    downloadRelationshipsJSON(relationships, 'questionnaire-relationships.json');
  };

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = e.target?.result as string;
        const imported = importRelationshipsFromJSON(json);

        if (!imported) {
          setImportError('Format JSON invalide');
          return;
        }

        // Save all imported relationships
        imported.forEach(relationship => saveRelationship(relationship));
        setImportError(null);
      } catch (error) {
        setImportError('Erreur lors de l\'import: ' + (error as Error).message);
      }
    };
    reader.readAsText(file);
  };

  const handleReset = () => {
    if (confirm('Êtes-vous sûr de vouloir réinitialiser toutes les relations aux valeurs par défaut ?')) {
      resetRelationships();
      setEditingRelationship(null);
      setIsCreating(false);
    }
  };

  if (isCreating || editingRelationship) {
    return (
      <RelationshipEditor
        relationship={editingRelationship || undefined}
        existingRelationships={relationships}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    );
  }

  return (
    <div className={styles.container}>
      <Card variant="highlight">
        <div className={styles.info}>
          <h3 className={styles.infoTitle}>Éditeur de Relations</h3>
          <p className={styles.infoText}>
            Configurez les relations de support et d'attaque entre positions philosophiques.
            Ces relations peuvent être utilisées pour visualiser les connections dans le graphe de résultats.
          </p>
        </div>
      </Card>

      <div className={styles.actions}>
        <Button variant="primary" onClick={handleCreate}>
          + Nouvelle Relation
        </Button>
        <Button variant="secondary" onClick={handleExport}>
          📥 Exporter (JSON)
        </Button>
        <label className={styles.importLabel}>
          <span className={styles.importButton}>
            📤 Importer (JSON)
          </span>
          <input
            type="file"
            accept=".json"
            onChange={handleImport}
            className={styles.fileInput}
          />
        </label>
        <Button variant="ghost" onClick={handleReset}>
          ⟲ Réinitialiser
        </Button>
      </div>

      {importError && (
        <div className={styles.error}>
          ⚠️ {importError}
        </div>
      )}

      <div className={styles.relationships}>
        <h3 className={styles.sectionTitle}>
          Relations Existantes ({relationships.length})
        </h3>
        {relationships.length === 0 ? (
          <Card>
            <div className={styles.empty}>
              Aucune relation configurée. Créez-en une avec le bouton ci-dessus.
            </div>
          </Card>
        ) : (
          relationships.map((relationship, index) => (
            <RelationshipCard
              key={`${relationship.from}-${relationship.to}-${index}`}
              relationship={relationship}
              onEdit={() => handleEdit(relationship)}
              onDelete={() => handleDelete(relationship.from, relationship.to)}
            />
          ))
        )}
      </div>
    </div>
  );
};
