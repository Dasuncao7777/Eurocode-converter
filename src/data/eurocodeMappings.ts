import { EurocodeMapping } from '../types';

// Glass Type (Position 5)
export const glassType: EurocodeMapping = {
  'A': 'első',
  'C': 'első panorámaüveg'
};

// Glass Tint/Make Up (Positions 6-7)
export const glassTint: EurocodeMapping = {
  'BA': 'kék, akusztikus',
  'BB': 'kék, hőelnyelős',
  'BL': 'kék',
  'BS': 'kék, szolár',
  'BZ': 'bronz',
  'CA': 'natúr, akusztikus',
  'CB': 'natúr, hőelnyelős',
  'CC': 'szolár',
  'CD': 'szolár, akusztikus',
  'CK': 'szolár, fűthető',
  'CL': 'natúr',
  'GA': 'zöld, akusztikus',
  'GB': 'zöld, hőelnyelős',
  'GC': 'zöld, hőelnyelős, akusztikus',
  'GN': 'zöld',
  'GS': 'zöld',
  'GR': 'zöld, akusztikus',
  'LG': 'világoszöld'
};

// Top Tints (Position 7 when following specific patterns)
export const topTints: EurocodeMapping = {
  'BL': 'kék napvédősáv',
  'GN': 'zöld napvédősáv',
  'GY': 'szürke napvédősáv',
  'LG': 'világoszöld napvédősáv'
};

// Characteristics (Position 8+)
export const characteristics: EurocodeMapping = {
  'A': 'antenna',
  'B': 'akusztikus',
  'C': 'kamera',
  'E': 'emergency box',
  'F': '',
  'G': 'GPS antenna',
  'H': 'fűthető',
  'J': 'TV antenna',
  'K': 'fűtés a fólin keresztül',
  'L': 'kék napvédősáv',
  'M': 'szenzor (eső és/vagy fény)',
  'O': 'páraszenzor',
  'P': 'kamera kihagyás',
  'U': 'Head Up Display',
  'V': 'alvázszám ablak',
  'W': 'keret (alsó sín)', 
  'Z': 'kerettel'
};