import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';

const TIMETABLE = [
  { day: 'Monday', time: '09:30 AM - 11:30 AM', course: 'DCIT 324: Mobile App Dev', venue: 'LH 24' },
  { day: 'Tuesday', time: '11:30 AM - 01:30 PM', course: 'DCIT 308: Research Methods', venue: 'NNB' },
  { day: 'Wednesday', time: '07:30 AM - 09:30 AM', course: 'DCIT 312: Information Security', venue: 'LH 12' },
  { day: 'Thursday', time: '01:30 PM - 03:30 PM', course: 'DCIT 304: Computer Networks', venue: 'SC Seminar Room' },
  { day: 'Friday', time: '09:30 AM - 11:30 AM', course: 'DCIT 318: Data Mining', venue: 'JQB 23' },
];

export default function TimetableScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Class Timetable</Text>
      {TIMETABLE.map((entry, index) => (
        <View key={index} style={styles.entryCard}>
          <Text style={styles.day}>{entry.day}</Text>
          <Text style={styles.time}>{entry.time}</Text>
          <Text style={styles.course}>{entry.course}</Text>
          <Text style={styles.venue}>Venue: {entry.venue}</Text>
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
  entryCard: {
    marginBottom: 15,
    padding: 15,
    backgroundColor: '#f8f9fa',
    borderLeftWidth: 4,
    borderLeftColor: '#28a745',
    borderRadius: 4,
  },
  day: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#28a745',
  },
  time: {
    fontSize: 14,
    color: '#666',
    marginVertical: 4,
  },
  course: {
    fontSize: 15,
    fontWeight: '500',
    color: '#333',
  },
  venue: {
    fontSize: 13,
    color: '#777',
    marginTop: 2,
  },
});
