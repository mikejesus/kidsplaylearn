/**
 * Age group definitions for BrainSprout
 */

import type { AgeGroupInfo } from '@/lib/types';

export const ageGroups: AgeGroupInfo[] = [
  {
    id: 'sprouts',
    name: 'Sprouts',
    ageRange: '3-5 years',
    grades: ['Preschool', 'Pre-K', 'Kindergarten'],
    color: 'bg-sprouts',
  },
  {
    id: 'explorers',
    name: 'Explorers',
    ageRange: '6-8 years',
    grades: ['Grade 1', 'Grade 2', 'Grade 3'],
    color: 'bg-explorers',
  },
  {
    id: 'adventurers',
    name: 'Adventurers',
    ageRange: '9-12 years',
    grades: ['Grade 4', 'Grade 5', 'Grade 6'],
    color: 'bg-adventurers',
  },
];

/**
 * Get age group by ID
 */
export function getAgeGroup(id: string): AgeGroupInfo | undefined {
  return ageGroups.find(group => group.id === id);
}

/**
 * Get age group by age
 */
export function getAgeGroupByAge(age: number): AgeGroupInfo {
  if (age <= 5) return ageGroups[0]; // Sprouts
  if (age <= 8) return ageGroups[1]; // Explorers
  return ageGroups[2]; // Adventurers
}

/**
 * Get age group by grade
 */
export function getAgeGroupByGrade(grade: string): AgeGroupInfo | undefined {
  return ageGroups.find(group =>
    group.grades.some(g => g.toLowerCase().includes(grade.toLowerCase()))
  );
}