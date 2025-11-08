import { Course } from '../types/course';

export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'React Native Avançado',
    description: 'Aprenda React Native com TypeScript e hooks avançados',
    instructor: 'João Silva',
    duration: 40,
    progress: 75,
    completedHours: 30,
    category: 'Desenvolvimento Mobile',
    image: '📱',
    tasks: [
      {
        id: '1-1',
        title: 'Configuração do Ambiente',
        description: 'Instalar e configurar React Native CLI',
        duration: 120,
        completed: true,
        progress: 100
      },
      {
        id: '1-2',
        title: 'Componentes Personalizados',
        description: 'Criar componentes reutilizáveis com TypeScript',
        duration: 180,
        completed: true,
        progress: 100
      },
      {
        id: '1-3',
        title: 'Navegação entre Telas',
        description: 'Implementar React Navigation',
        duration: 240,
        completed: false,
        progress: 50
      }
    ]
  },
  {
    id: '2',
    title: 'TypeScript para Iniciantes',
    description: 'Domine os fundamentos do TypeScript',
    instructor: 'Maria Santos',
    duration: 20,
    progress: 30,
    completedHours: 6,
    category: 'Programação',
    image: '⚡',
    tasks: [
      {
        id: '2-1',
        title: 'Tipos Básicos',
        description: 'Aprender string, number, boolean, array',
        duration: 90,
        completed: true,
        progress: 100
      },
      {
        id: '2-2',
        title: 'Interfaces e Types',
        description: 'Criar tipos personalizados',
        duration: 120,
        completed: false,
        progress: 20
      }
    ]
  },
  {
    id: '3',
    title: 'UI/UX Design',
    description: 'Princípios de design para aplicativos móveis',
    instructor: 'Pedro Costa',
    duration: 35,
    progress: 10,
    completedHours: 3.5,
    category: 'Design',
    image: '🎨',
    tasks: [
      {
        id: '3-1',
        title: 'Fundamentos do Design',
        description: 'Cores, tipografia e espaçamento',
        duration: 180,
        completed: false,
        progress: 10
      }
    ]
  }
];