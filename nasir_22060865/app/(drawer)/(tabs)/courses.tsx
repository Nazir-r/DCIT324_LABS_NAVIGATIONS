import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';

const COURSES = [
  { code: 'DCIT 308', title: 'Research Methods', credits: 3 },
  { code: 'DCIT 324', title: 'Mobile Application Development', credits: 3 },
  { code: 'DCIT 312', title: 'Information Security', credits: 3 },
  { code: 'DCIT 304', title: 'Computer Networks', credits: 3 },
  { code: 'DCIT 318', title: 'Data Mining', credits: 3 },
];

export default function CoursesScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Enrolled Courses</Text>
      {COURSES.map((course, index) => (
        <View key={index} style={styles.courseRow}>
          <Text style={styles.courseCode}>{course.code}</Text>
          <View style={styles.detailsContainer}>
            <Text style={styles.courseTitle}>{course.title}</Text>
            <Text style={styles.courseCredits}>{course.credits} Credit Hours</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  courseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  courseCode: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#007AFF',
    width: 90,
  },
  detailsContainer: {
    flex: 1,
  },
  courseTitle: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  courseCredits: {
    fontSize: 13,
    color: '#777',
    marginTop: 2,
  },
});
