export type Role = 'user' | 'assistant' | 'system';

export interface Message {
  id: string;
  threadId: string;
  role: Role;
  content: string;
  createdAt: string;
}

export interface ChatThread {
  id: string;
  userId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages?: Message[];
}

export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: string;
}

export interface CodeExecutionRequest {
  language: string;
  code: string;
  stdin?: string;
}

export interface CodeExecutionResponse {
  stdout: string;
  stderr: string;
  exitCode: number;
  executionTimeMs: number;
}
