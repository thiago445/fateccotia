import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Course } from '../app/types/course';
import { mockCourses } from '../app/data/mockData';
import CourseCard from '../app/components/CourseCard';
import CoursePopup from '../app/components/CoursePopup';

export default function CourseListScreen() {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [popupVisible, setPopupVisible] = useState(false);

  const handleTaskPress = (course: Course) => {
    console.log('Abrindo popup para curso:', course.title);
    setSelectedCourse(course);
    setPopupVisible(true);
  };

  const handleClosePopup = () => {
    console.log('Fechando popup');
    setPopupVisible(false);
    setSelectedCourse(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Meus Cursos</Text>
        <Text style={styles.headerSubtitle}>
          Continue de onde parou
        </Text>
      </View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {mockCourses.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>Nenhum curso encontrado</Text>
          </View>
        ) : (
          mockCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onTaskPress={() => handleTaskPress(course)}
            />
          ))
        )}
      </ScrollView>

      {/* CoursePopup sempre no final, mas controlado por visible */}
      <CoursePopup
        visible={popupVisible}
        course={selectedCourse}
        onClose={handleClosePopup}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    paddingHorizontal: 16,
    paddingTop: 60,
  },
  header: {
    marginBottom: 24,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  headerSubtitle: {
    color: '#B0B0B0',
    fontSize: 16,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    color: '#B0B0B0',
    fontSize: 16,
  },
});