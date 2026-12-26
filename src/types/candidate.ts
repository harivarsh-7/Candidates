export interface ProjectFileAttachment {
  name: string;
  size?: string;
  type?: string;
}

export interface CandidateProfile {
  id: string;
  userId?: string;
  fullName: string;
  email: string;
  phone: string;
  role: string;
  experience: string;
  salaryExpectation: string;
  photoUrl?: string;
  age: string;
  gender: string;
  qualification: string;
  projectFiles?: ProjectFileAttachment[];
  portfolioUrl?: string;
  githubUrl?: string;
  coverNote?: string;
  resumeFileName?: string;
  appliedAt: string;
  avatarColor?: string;
  isOpenToWork?: boolean;
}


