import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export const EVENTS = [
  {
    id: '1',
    title: 'Annual UG Hackathon 2026',
    date: 'August 12, 2026',
    description: 'Showcase your coding skills in our annual 24-hour hackathon. Registration is open to all departments. Prizes include internships, laptops, and cash rewards!',
  },
  {
    id: '2',
    title: 'Guest Lecture on Quantum Computing',
    date: 'August 15, 2026',
    description: 'Join Dr. Kwabena Mensah from MIT for a fascinating lecture on the future of quantum computing and its implications for cryptography.',
  },
  {
    id: '3',
    title: 'Career Fair at Great Hall',
    date: 'August 20, 2026',
    description: 'Meet top industry employers, get feedback on your CV, and secure internships or post-graduation job offers. Dress formally.',
  },
  {
    id: '4',
    title: 'Inter-Hall Football Finals',
    date: 'August 22, 2026',
    description: 'Come support your hall as Sarbah Hall takes on Commonwealth Hall in the thrilling finals of the Inter-Hall Football Cup. Kickoff at 3 PM!',
  },
  {
    id: '5',
    title: 'Matriculation Ceremony',
    date: 'September 05, 2026',
    description: 'Official welcome and matriculation ceremony for all newly admitted students. Attendance is compulsory, and matriculants must be in formal attire.',
  },
];

export default function FeedScreen() {
  const router = useRouter();

  const handleSelectEvent = (event: typeof EVENTS[0]) => {
    router.push({
      pathname: `/home/${event.id}`,
      params: {
        title: event.title,
        date: event.date,
        description: event.description,
      },
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Campus Events</Text>
      {EVENTS.map((event) => (
        <TouchableOpacity
          key={event.id}
          style={styles.card}
          onPress={() => handleSelectEvent(event)}
          activeOpacity={0.7}
        >
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.date}>{event.date}</Text>
          <Text style={styles.tapText}>Tap for details &rarr;</Text>
        </TouchableOpacity>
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
    marginBottom: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: '#fdfdfd',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  date: {
    fontSize: 13,
    color: '#666',
    marginTop: 4,
  },
  tapText: {
    fontSize: 12,
    color: '#007AFF',
    marginTop: 8,
    textAlign: 'right',
  },
});
