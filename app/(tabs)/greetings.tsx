
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, Platform } from 'react-native';
import { Stack } from 'expo-router';
import { colors } from '@/styles/commonStyles';
import { Button } from '@/components/button';

export default function GreetingsScreen() {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [greetings, setGreetings] = useState([
    { id: '1', name: 'Anna', message: 'Pozdrawiam wszystkich słuchaczy!', time: '10:30' },
    { id: '2', name: 'Marek', message: 'Super muzyka, słucham codziennie!', time: '11:15' },
    { id: '3', name: 'Kasia', message: 'Pozdrowienia dla ekipy z Warszawy!', time: '12:00' },
  ]);

  const handleSubmit = () => {
    if (name.trim() && message.trim()) {
      const newGreeting = {
        id: Date.now().toString(),
        name: name.trim(),
        message: message.trim(),
        time: new Date().toLocaleTimeString('pl-PL', { hour: '2-digit', minute: '2-digit' }),
      };
      setGreetings([newGreeting, ...greetings]);
      setName('');
      setMessage('');
      console.log('New greeting added:', newGreeting);
    }
  };

  return (
    <>
      {Platform.OS === 'ios' && (
        <Stack.Screen
          options={{
            title: 'Pozdrowienia',
            headerStyle: {
              backgroundColor: colors.background,
            },
            headerTintColor: colors.text,
          }}
        />
      )}
      <View style={styles.container}>
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            Platform.OS !== 'ios' && styles.scrollContentWithTabBar,
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.formContainer}>
            <Text style={styles.title}>Wyślij Pozdrowienia</Text>
            <TextInput
              style={styles.input}
              placeholder="Twoje imię"
              placeholderTextColor={colors.textSecondary}
              value={name}
              onChangeText={setName}
            />
            <TextInput
              style={[styles.input, styles.messageInput]}
              placeholder="Twoja wiadomość"
              placeholderTextColor={colors.textSecondary}
              value={message}
              onChangeText={setMessage}
              multiline
              numberOfLines={4}
            />
            <Button onPress={handleSubmit}>
              Wyślij
            </Button>
          </View>

          <View style={styles.greetingsContainer}>
            <Text style={styles.sectionTitle}>Ostatnie Pozdrowienia</Text>
            {greetings.map((greeting) => (
              <View key={greeting.id} style={styles.greetingCard}>
                <View style={styles.greetingHeader}>
                  <Text style={styles.greetingName}>{greeting.name}</Text>
                  <Text style={styles.greetingTime}>{greeting.time}</Text>
                </View>
                <Text style={styles.greetingMessage}>{greeting.message}</Text>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: 16,
  },
  scrollContentWithTabBar: {
    paddingBottom: 100,
  },
  formContainer: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  input: {
    backgroundColor: colors.background,
    borderRadius: 8,
    padding: 12,
    color: colors.text,
    fontSize: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.textSecondary,
  },
  messageInput: {
    height: 100,
    textAlignVertical: 'top',
  },
  greetingsContainer: {
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 16,
  },
  greetingCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
  },
  greetingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  greetingName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
  greetingTime: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  greetingMessage: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 20,
  },
});
