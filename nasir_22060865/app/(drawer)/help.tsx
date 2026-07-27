import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';

const FAQS = [
  {
    question: 'How do I edit my profile information?',
    answer: 'Navigate to the Profile tab in the bottom navigation bar and click the "Edit Profile" button. You can then update your name, bio, and programme and click "Save".',
  },
  {
    question: 'Where can I find my course schedule?',
    answer: 'Your class entries are listed under the "Timetable" tab in the bottom navigation bar. It shows the days, times, courses, and venues.',
  },
  {
    question: 'How do I read event details from the feed?',
    answer: 'On the Home tab, you will see a list of campus news and events in the Feed. Tap on any event to see its title, date, and full details.',
  },
];

export default function HelpScreen() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Help & Support</Text>
      <Text style={styles.subheader}>Frequently Asked Questions (FAQ)</Text>
      {FAQS.map((faq, index) => (
        <View key={index} style={styles.faqCard}>
          <Text style={styles.question}>Q: {faq.question}</Text>
          <Text style={styles.answer}>A: {faq.answer}</Text>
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
    marginBottom: 5,
  },
  subheader: {
    fontSize: 14,
    color: '#666',
    marginBottom: 25,
  },
  faqCard: {
    marginBottom: 20,
    padding: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
    backgroundColor: '#f9f9f9',
  },
  question: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  answer: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
});
