import { glassType, glassTint, topTints, characteristics } from '../data/eurocodeMappings';
import { DecodedEurocode } from '../types';

export function decodeEurocode(eurocode: string): string[] {
  // Check for manufacturer suffixes
  const hasAgcSuffix = eurocode.endsWith('-2');
  const hasGlavistaSuffix = eurocode.endsWith('-3');
  
  let cleanEurocode = eurocode;
  if (hasAgcSuffix) {
    cleanEurocode = eurocode.replace('-2', '');
  } else if (hasGlavistaSuffix) {
    cleanEurocode = eurocode.replace('-3', '');
  }
  
  // Find the position of 'Z' and cut everything after it (except for -2/-3 which we already handled)
  const zIndex = cleanEurocode.lastIndexOf('Z');
  if (zIndex !== -1) {
    cleanEurocode = cleanEurocode.substring(0, zIndex + 1);
  }
  
  if (cleanEurocode.length < 5) {
    throw new Error('Eurocode túl rövid. Legalább 5 karakter szükséges.');
  }

  // Remove first 4 digits
  const lettersOnly = cleanEurocode.substring(4);
  const result: string[] = [];

  let position = 0;

  // Position 5: Glass Type (always single letter)
  if (position < lettersOnly.length) {
    const glassTypeChar = lettersOnly[position];
    if (glassType[glassTypeChar]) {
      result.push(glassType[glassTypeChar]);
    }
    position++;
  }

  // Positions 6-7: Glass Tint/Color (ALWAYS 2 letters)
  if (position + 1 < lettersOnly.length) {
    const colorCode = lettersOnly.substring(position, position + 2);
    if (glassTint[colorCode]) {
      result.push(glassTint[colorCode]);
    }
    position += 2;
  }

  // Process all remaining characters as individual characteristics
  while (position < lettersOnly.length) {
    const char = lettersOnly[position];
    
    // Check for two-character top tints first
    if (position + 1 < lettersOnly.length) {
      const twoChar = lettersOnly.substring(position, position + 2);
      if (topTints[twoChar]) {
        result.push(topTints[twoChar]);
        position += 2;
        continue;
      }
    }
    
    // Check single character characteristics
    if (characteristics[char] && characteristics[char] !== '') {
      result.push(characteristics[char]);
    }
    position++;
  }

  const filteredResult = result.filter(item => item && item.trim() !== '');
  
  // Add manufacturer if suffix was present
  if (hasAgcSuffix) {
    filteredResult.push('AGC');
  } else if (hasGlavistaSuffix) {
    filteredResult.push('Glavista');
  }
  
  return filteredResult;
}

export function formatDecodedResult(decoded: string[]): string {
  return decoded.join(', ');
}