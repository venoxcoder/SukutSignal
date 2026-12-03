/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'uz' | 'ru';

export type ThemeMode = 'light' | 'dark';

export type SectionType = 
  | 'home' 
  | 'assessment' 
  | 'request' 
  | 'self_help' 
  | 'my_requests' 
  | 'specialist_portal' 
  | 'articles' 
  | 'soundscapes' 
  | 'privacy';

// User Authentication & Roles
export type UserRole = 'guest' | 'user' | 'specialist';

export interface UserProfile {
  id: string;
  username: string;
  email: string;
  name: string;
  role: UserRole;
  avatarColor: string;
  pinCode?: string;
  createdAt: string;
}

// Assessment types
export type AssessmentTestId = 'stress' | 'anxiety' | 'mood' | 'burnout';

export interface AssessmentQuestion {
  id: number;
  questionUz: string;
  questionRu: string;
}

export interface AssessmentAnswerOption {
  value: number;
  labelUz: string;
  labelRu: string;
}

export interface AssessmentTest {
  id: AssessmentTestId;
  titleUz: string;
  titleRu: string;
  descUz: string;
  descRu: string;
  estimatedTimeUz: string;
  estimatedTimeRu: string;
  questions: AssessmentQuestion[];
  options: AssessmentAnswerOption[];
  getFeedback: (score: number, lang: Language) => {
    levelUz: string;
    levelRu: string;
    badgeColor: string;
    descriptionUz: string;
    descriptionRu: string;
    recommendationsUz: string[];
    recommendationsRu: string[];
    isHighRisk: boolean;
  };
}

export interface AssessmentResultRecord {
  id: string;
  testId: AssessmentTestId;
  testTitleUz: string;
  testTitleRu: string;
  score: number;
  maxScore: number;
  levelUz: string;
  levelRu: string;
  date: string;
  summaryUz: string;
  summaryRu: string;
}

// Self Help types
export type BreathingTechnique = 'slow' | 'box' | 'calm478';

export interface MicroStepItem {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
}

export interface MoodLogEntry {
  id: string;
  emoji: string;
  moodUz: string;
  moodRu: string;
  intensity: number; // 1-10
  note?: string;
  date: string;
}

// Request types
export interface PsychologistReply {
  id: string;
  sender: 'psychologist' | 'user';
  senderNameUz: string;
  senderNameRu: string;
  textUz: string;
  textRu: string;
  timestamp: string;
}

export interface PsychologistRequest {
  id: string; // e.g. SS-8492
  typeUz: string;
  typeRu: string;
  contactMethodUz: string;
  contactMethodRu: string;
  contactDetail?: string;
  message: string;
  preferredTime: string;
  urgency: 'low' | 'medium' | 'high';
  createdAt: string;
  status: 'pending' | 'in_review' | 'replied';
  assignedSpecialist?: string;
  clientUsername?: string;
  attachedAssessment?: {
    testName: string;
    scoreLevel: string;
  };
  replies: PsychologistReply[];
}

// Psychoeducation Library Article
export interface PsychoArticle {
  id: string;
  categoryUz: string;
  categoryRu: string;
  titleUz: string;
  titleRu: string;
  readTimeUz: string;
  readTimeRu: string;
  summaryUz: string;
  summaryRu: string;
  contentUz: string[];
  contentRu: string[];
  practicalTipUz: string;
  practicalTipRu: string;
}

// Personal Safety Plan
export interface PersonalSafetyPlan {
  warningSigns: string[];
  calmingActivities: string[];
  trustedContacts: { name: string; phone: string; role: string }[];
  safeSpaces: string[];
  professionalHelplines: { name: string; phone: string; description: string }[];
}
