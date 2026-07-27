import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';

const ANNOUNCEMENTS = [
  {
    id: '1',
    title: 'Midsem Examinations Schedule',
    date: 'July 28, 2026',
    text: 'The midsem examinations timetable has been published. Please check your department boards for details.',
  },
  {
    id: '2',
    title: 'SRC Week Celebration Starts',
    date: 'August 01, 2026',
    text: 'Join us for the annual SRC week celebrations starting this weekend. Various activities have been lined up.',
  },
  {
    id: '3',
    title: 'Library Extended Hours',
    date: 'August 03, 2026',
    text: 'In preparation for final examinations, Balme Library will operate under extended hours (8:00 AM - 12:00 AM) starting next Monday.',
  },
  {
    id: '4',
    title: 'WiFi Maintenance on Campus',
    date: 'August 05, 2026',
    text: 'The campus IT department will be performing routine WiFi maintenance. Expect brief downtime in hostels.',
  },
  {
    id: '5',
    title: 'Registration Deadline Extended',
    date: 'August 10, 2026',
    text: 'The deadline for semester course registration has been extended by one week. Late fees will apply thereafter.',
  },
];

export default function AnnouncementsScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Announcements</Text>
      {ANNOUNCEMENTS.map((announcement) => (
        <View key={announcement.id} style={styles.card}>
          <Text style={styles.title}>{announcement.title}</Text>
          <Text style={styles.date}>{announcement.date}</Text>
          <Text style={styles.body}>{announcement.text}</Text>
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
  card: {
    marginBottom: 20,
    padding: 15,
    borderWidth: 1,
    borderColor: '#eee',
    borderRadius: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  date: {
    fontSize: 12,
    color: '#888',
    marginVertical: 5,
  },
  body: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
});
