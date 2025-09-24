export interface EurocodeMapping {
  [key: string]: string;
}

export interface DecodedEurocode {
  glassType: string;
  glassTint: string;
  topTint: string;
  characteristics: string[];
}