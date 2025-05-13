export interface Dictation {
  id: string;
  difficulty: 'facile' | 'moyen' | 'difficile';
  theme: string;
  content: string;
}
