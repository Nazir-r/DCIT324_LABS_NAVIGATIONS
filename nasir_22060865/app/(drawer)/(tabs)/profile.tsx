import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useProfile } from '../../../context/ProfileContext';

export default function ProfileScreen() {
  const router = useRouter();
  const { profile } = useProfile();

  const handleEditProfile = () => {
    router.push({
      pathname: '/edit-profile',
      params: {
        name: profile.name,
        programme: profile.programme,
        bio: profile.bio,
      },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Student Profile</Text>
      
      <View style={styles.profileCard}>
        <Text style={styles.label}>Name:</Text>
        <Text style={styles.value}>{profile.name}</Text>

        <Text style={styles.label}>Index Number:</Text>
        <Text style={styles.value}>{profile.indexNumber}</Text>

        <Text style={styles.label}>Programme:</Text>
        <Text style={styles.value}>{profile.programme}</Text>

        <Text style={styles.label}>Level:</Text>
        <Text style={styles.value}>{profile.level}</Text>

        <Text style={styles.label}>Bio:</Text>
        <Text style={styles.bioValue}>{profile.bio}</Text>
      </View>

      <Button title="Edit Profile" onPress={handleEditProfile} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  profileCard: {
    padding: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    backgroundColor: '#f9f9f9',
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    marginTop: 10,
  },
  value: {
    fontSize: 16,
    color: '#111',
    marginBottom: 5,
  },
  bioValue: {
    fontSize: 15,
    fontStyle: 'italic',
    color: '#444',
    marginBottom: 5,
  },
});
