export interface User {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  createdBy: User;
  createdAt: Date;
  updatedAt: Date;
}

export interface Review {
  id: string;
  projectId: string;
  reviewer: User;
  feedback: string;
  rating: number;
  createdAt: Date;
}

export interface PeerEvaluation {
  projectId: string;
  evaluatorId: string;
  evaluatedUserId: string;
  score: number;
  comments: string;
}

export interface TeacherMonitoring {
  projectId: string;
  studentId: string;
  progress: number; // percentage
  feedback: string;
}