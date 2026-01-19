import { Vignette } from '@/types/vignette';
import { MappingConfig, Relationship } from '@/types/philosophical';
import { validateMappingConfig } from './mappingValidator';
import { validateRelationshipArray } from './relationshipValidator';

export interface QuestionnaireConfig {
  version: string;
  vignettes?: Vignette[];
  mappings?: MappingConfig;
  relationships?: Relationship[];
  // Legacy field for backward compatibility
  conflicts?: Relationship[];
}

const CONFIG_VERSION = '2.0.0';

export const exportUnifiedConfig = (
  vignettes: Vignette[],
  mappings: MappingConfig | null,
  relationships: Relationship[] | null
): string => {
  const config: QuestionnaireConfig = {
    version: CONFIG_VERSION,
  };

  if (vignettes && vignettes.length > 0) {
    config.vignettes = vignettes;
  }

  if (mappings) {
    config.mappings = mappings;
  }

  if (relationships && relationships.length > 0) {
    config.relationships = relationships;
  }

  return JSON.stringify(config, null, 2);
};

export interface ImportValidationResult {
  valid: boolean;
  errors: string[];
  config?: QuestionnaireConfig;
}

export const importUnifiedConfig = (json: string): ImportValidationResult => {
  const errors: string[] = [];

  try {
    const parsed = JSON.parse(json) as QuestionnaireConfig;

    // Validate version
    if (!parsed.version) {
      errors.push('Version manquante dans la configuration');
    }

    // Validate vignettes (basic check)
    if (parsed.vignettes) {
      if (!Array.isArray(parsed.vignettes)) {
        errors.push('Les vignettes doivent être un tableau');
      }
    }

    // Validate mappings
    if (parsed.mappings) {
      const mappingsValidation = validateMappingConfig(parsed.mappings);
      if (!mappingsValidation.valid) {
        errors.push(`Mappings invalides: ${mappingsValidation.errors.join(', ')}`);
      }
    }

    // Validate relationships (including legacy conflicts)
    if (parsed.relationships) {
      const relationshipsValidation = validateRelationshipArray(parsed.relationships);
      if (!relationshipsValidation.valid) {
        errors.push(`Relations invalides: ${relationshipsValidation.errors.join(', ')}`);
      }
    }

    // Legacy: Merge conflicts into relationships if present
    if (parsed.conflicts) {
      const conflictsValidation = validateRelationshipArray(parsed.conflicts);
      if (!conflictsValidation.valid) {
        errors.push(`Conflits (legacy) invalides: ${conflictsValidation.errors.join(', ')}`);
      } else {
        // Merge legacy conflicts into relationships
        parsed.relationships = [...(parsed.relationships || []), ...parsed.conflicts];
        delete parsed.conflicts;
      }
    }

    if (errors.length === 0) {
      return {
        valid: true,
        errors: [],
        config: parsed,
      };
    } else {
      return {
        valid: false,
        errors,
      };
    }
  } catch (error) {
    return {
      valid: false,
      errors: [`Erreur de parsing JSON: ${(error as Error).message}`],
    };
  }
};

export const downloadUnifiedConfig = (
  vignettes: Vignette[],
  mappings: MappingConfig | null,
  relationships: Relationship[] | null,
  filename: string = 'questionnaire-config.json'
): void => {
  const json = exportUnifiedConfig(vignettes, mappings, relationships);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};
