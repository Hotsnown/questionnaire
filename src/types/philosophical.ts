export type PositionId = 'N1' | 'N2' | 'N3' | 'N4' | 'N5' | 'N6';

export interface PhilosophicalPosition {
  id: PositionId;
  name: string;
  description: string;
  sepUrl: string;
}

export type RelationType = 'support' | 'attack';

export interface Relationship {
  from: PositionId;
  to: PositionId;
  type: RelationType;
  strength: number;
  // Optional metadata for attack relationships (conflicts)
  name?: string;
  explanation?: string;
  reference?: string;
  sepUrl?: string;
}

// Legacy type alias for backward compatibility
export type Conflict = Relationship;

// Mapping configuration
export type ResponseKey = `${string}-${string}`;

export interface MappingConfig {
  [key: string]: PositionId[];
}
