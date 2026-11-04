export interface UserProfile {
  fullName: string;
  academicLevel: string;
  intendedMajor: string;
  gpa: string;
  stateOrRegion: string;
  country: string;
  citizenshipStatus: string;
  demographics: string[];
  interestsAndActivities: string[];
  financialNeed: 'High' | 'Moderate' | 'Low' | 'Any';
  institutionType: string[];
  specialCircumstances: string;
  focusKeywords: string;
}

export interface Scholarship {
  id: string;
  name: string;
  provider: string;
  awardAmount: string;
  deadline: string;
  matchScore: number;
  category: string;
  matchReason: string;
  eligibilitySummary: string;
  requirements: string[];
  directUrl?: string;
  applicationTip?: string;
  isNeedBased?: boolean;
  isMeritBased?: boolean;
  difficulty?: 'Accessible' | 'Moderate' | 'Competitive' | 'Highly Selective';
}

export interface GroundingSource {
  title?: string;
  uri?: string;
}

export interface SearchResult {
  summary: string;
  recommendedStrategy: string[];
  scholarships: Scholarship[];
  groundingSources: GroundingSource[];
  searchQueries?: string[];
  quotaExceeded?: boolean;
  isFallback?: boolean;
}

export type ApplicationStatus = 'Saved' | 'In Progress' | 'Submitted' | 'Awarded' | 'Passed';

export interface SavedScholarshipItem {
  scholarship: Scholarship;
  status: ApplicationStatus;
  savedAt: string;
  notes: string;
  deadlineDate?: string;
}

export interface PersonaPreset {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  profile: UserProfile;
}
