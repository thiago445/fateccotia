import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Course } from '../types/course';
import ProgressBar from './ProgressBar';

interface CourseCardProps {
  course: Course;
  onTaskPress: (course: Course) => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onTaskPress }) => {
  const router = useRouter();

  const handleCardPress = () => {
    console.log('Navegando para curso:', course.id);
    // @ts-ignore
    router.push(`/course-detail/${course.id}`);
  };

  const handleTaskButtonPress = (e: any) => {
    e.stopPropagation();
    console.log('Abrindo tarefas do curso:', course.title);
    onTaskPress(course);
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handleCardPress}>
      <View style={styles.header}>
        <Text style={styles.emoji}>{course.image}</Text>
        <View style={styles.headerText}>
          <Text style={styles.title}>{course.title}</Text>
          <Text style={styles.instructor}>{course.instructor}</Text>
        </View>
      </View>
      
      <Text style={styles.description} numberOfLines={2}>
        {course.description}
      </Text>
      
      <View style={styles.stats}>
        <Text style={styles.stat}>
          {course.completedHours}h de {course.duration}h
        </Text>
        <Text style={styles.category}>{course.category}</Text>
      </View>
      
      <ProgressBar progress={course.progress} />
      
      <TouchableOpacity 
        style={styles.taskButton}
        onPress={handleTaskButtonPress}
      >
        <Text style={styles.taskButtonText}>
          Ver Tarefas ({course.tasks.length})
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1E1E1E',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  emoji: {
    fontSize: 32,
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  instructor: {
    color: '#BB86FC',
    fontSize: 14,
  },
  description: {
    color: '#B0B0B0',
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 20,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  stat: {
    color: '#4CAF50',
    fontSize: 12,
    fontWeight: '600',
  },
  category: {
    color: '#FF9800',
    fontSize: 12,
    fontWeight: '600',
  },
  taskButton: {
    backgroundColor: '#333',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 8,
  },
  taskButtonText: {
    color: '#BB86FC',
    fontSize: 12,
    fontWeight: '600',
  },
});

export default CourseCard;