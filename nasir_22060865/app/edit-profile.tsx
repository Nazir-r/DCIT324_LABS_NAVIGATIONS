import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useProfile } from '../context/ProfileContext';

export default function EditProfileScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { updateProfile } = useProfile();

  // Pre-fill with the values passed via search params, or default to empty strings
  const [name, setName] = useState((params.name as string) || '');
  const [programme, setProgramme] = useState((params.programme as string) || '');
  const [bio, setBio] = useState((params.bio as string) || '');

  const handleSave = () => {
    updateProfile({ name, programme, bio });
    router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Edit Profile Details</Text>

      <Text style={styles.label}>Name</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Enter your name"
      />

      <Text style={styles.label}>Programme</Text>
      <TextInput
        style={styles.input}
        value={programme}
        onChangeText={setProgramme}
        placeholder="Enter your programme"
      />

      <Text style={styles.label}>Bio</Text>
      <TextInput
        style={[styles.input, styles.bioInput]}
        value={bio}
        onChangeText={setBio}
        placeholder="Enter your bio"
        multiline
        numberOfLines={4}
      />

      <View style={styles.buttonContainer}>
        <Button title="Save Changes" onPress={handleSave} color="#007AFF" />
      </View>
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
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 10,
    fontSize: 16,
    marginBottom: 20,
    backgroundColor: '#f9f9f9',
  },
  bioInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  buttonContainer: {
    marginTop: 10,
  },
});
