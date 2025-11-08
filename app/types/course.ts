export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: number; // em horas
  progress: number; // 0-100
  completedHours: number;
  category: string;
  image: string;
  tasks: Task[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  duration: number; // em minutos
  completed: boolean;
  progress: number; // 0-100
}