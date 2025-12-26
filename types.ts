
export interface IdData {
  fullName: string;
  role: string;
  idNumber: string;
  department: string;
  issueDate: string;
  expiryDate: string;
  photoDataUrl: string | null;
  themeColor: string;
}

export interface AIAnalysisResult {
  isGoodQuality: boolean;
  issues: string[];
  suggestions: string;
  score: number;
}

export enum AppStep {
  CAPTURE = 'CAPTURE',
  EDIT = 'EDIT',
  PRINT = 'PRINT'
}

export const THEME_COLORS = [
  // Ambient / Studio Palette (Existing)
  { name: 'Earth Brown', value: '#675647' },
  { name: 'Olive Accent', value: '#6C6E36' },
  { name: 'Sand Tan', value: '#E3BD90' },
  { name: 'Charcoal', value: '#3B3B3B' },

  // Professional / Corporate Palette (New)
  { name: 'Corporate Navy', value: '#1e3a8a' },    // Deep, authoritative blue
  { name: 'Trust Blue', value: '#2563eb' },         // Standard tech/corporate blue
  { name: 'Executive Teal', value: '#0f766e' },     // Sophisticated dark teal
  { name: 'Crimson', value: '#9f1239' },            // Professional red/burgundy
  { name: 'Forest Green', value: '#14532d' },       // Traditional dark green
  { name: 'Slate Gray', value: '#475569' },         // Neutral, modern gray
  { name: 'Regal Purple', value: '#581c87' },       // Creative/Leadership purple
  { name: 'Classic Black', value: '#000000' },      // High contrast black
];
