import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Course } from '../types/course';
import ProgressBar from './ProgressBar';

interface CoursePopupProps {
  visible: boolean;
  course: Course | null;
  onClose: () => void;
}

const CoursePopup: React.FC<CoursePopupProps> = ({ visible, course, onClose }) => {
  console.log('CoursePopup renderizado:', { visible, course: course?.title });

  // Se não estiver visível, não renderiza nada
  if (!visible) {
    return null;
  }

  // Se estiver visível mas não tiver curso, mostra mensagem de erro
  if (!course) {
    return (
      <Modal
        visible={visible}
        animationType="slide"
        transparent={true}
        onRequestClose={onClose}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Erro</Text>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.errorContent}>
              <Text style={styles.errorText}>Curso não encontrado</Text>
              <TouchableOpacity style={styles.continueButton} onPress={onClose}>
                <Text style={styles.continueButtonText}>Fechar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  }

  const formatTime = (minutes: number): string => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
  };

  const getTaskStatus = (task: any): string => {
    if (task.completed) return 'Concluída';
    if (task.progress > 0) return 'Em andamento';
    return 'Não iniciada';
  };

  const getStatusColor = (task: any): string => {
    if (task.completed) return '#4CAF50';
    if (task.progress > 0) return '#FFA000';
    return '#757575';
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Tarefas do Curso</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeButtonText}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.courseInfo}>
            <Text style={styles.courseName}>{course.title}</Text>
            <Text style={styles.courseInstructor}>{course.instructor}</Text>
            <ProgressBar progress={course.progress} showLabel={true} />
          </View>

          <ScrollView style={styles.tasksList}>
            {course.tasks.map((task) => (
              <View key={task.id} style={styles.taskItem}>
                <View style={styles.taskHeader}>
                  <Text style={styles.taskTitle}>{task.title}</Text>
                  <Text style={[styles.taskStatus, { color: getStatusColor(task) }]}>
                    {getTaskStatus(task)}
                  </Text>
                </View>
                
                <Text style={styles.taskDescription}>{task.description}</Text>
                
                <View style={styles.taskDetails}>
                  <Text style={styles.taskTime}>
                    ⏱️ {formatTime(task.duration)}
                  </Text>
                  <Text style={styles.taskProgress}>
                    Progresso: {task.progress}%
                  </Text>
                </View>
                
                <ProgressBar progress={task.progress} height={6} showLabel={false} />
                
                {!task.completed && (
                  <TouchableOpacity style={styles.continueButton}>
                    <Text style={styles.continueButtonText}>
                      {task.progress > 0 ? 'Continuar' : 'Iniciar'}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#1E1E1E',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 4,
  },
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  courseInfo: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  courseName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  courseInstructor: {
    color: '#BB86FC',
    fontSize: 14,
    marginBottom: 12,
  },
  tasksList: {
    paddingHorizontal: 20,
  },
  taskItem: {
    backgroundColor: '#2D2D2D',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#333',
  },
  taskHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  taskTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  taskStatus: {
    fontSize: 12,
    fontWeight: '600',
  },
  taskDescription: {
    color: '#B0B0B0',
    fontSize: 14,
    marginBottom: 12,
    lineHeight: 18,
  },
  taskDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  taskTime: {
    color: '#FFA000',
    fontSize: 12,
  },
  taskProgress: {
    color: '#4CAF50',
    fontSize: 12,
  },
  continueButton: {
    backgroundColor: '#BB86FC',
    padding: 8,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 8,
  },
  continueButtonText: {
    color: '#000000',
    fontSize: 12,
    fontWeight: '600',
  },
  errorContent: {
    padding: 20,
    alignItems: 'center',
  },
  errorText: {
    color: '#FFFFFF',
    fontSize: 16,
    marginBottom: 20,
  },
});

export default CoursePopup;