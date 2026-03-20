
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Platform } from 'react-native';
import { Stack } from 'expo-router';
import { colors } from '@/styles/commonStyles';

export default function ScheduleScreen() {
  const scheduleItems = [
    { time: '06:00 - 09:00', show: 'Poranny Mix', host: 'DJ Morning' },
    { time: '09:00 - 12:00', show: 'Muzyka na Dzień Dobry', host: 'DJ Sunshine' },
    { time: '12:00 - 15:00', show: 'Popołudniowe Hity', host: 'DJ Afternoon' },
    { time: '15:00 - 18:00', show: 'Drive Time', host: 'DJ Rush' },
    { time: '18:00 - 21:00', show: 'Wieczorne Klimaty', host: 'DJ Evening' },
    { time: '21:00 - 00:00', show: 'Nocna Sesja', host: 'DJ Night' },
    { time: '00:00 - 06:00', show: 'Nocny Mix', host: 'DJ Midnight' },
  ];

  return (
    <>
      {Platform.OS === 'ios' && (
        <Stack.Screen
          options={{
            title: 'Ramówka',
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
          <Text style={styles.title}>Ramówka Dnia</Text>
          {scheduleItems.map((item, index) => (
            <View key={index} style={styles.scheduleItem}>
              <Text style={styles.time}>{item.time}</Text>
              <View style={styles.showInfo}>
                <Text style={styles.showName}>{item.show}</Text>
                <Text style={styles.host}>{item.host}</Text>
              </View>
            </View>
          ))}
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 24,
  },
  scheduleItem: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  time: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.primary,
    width: 120,
  },
  showInfo: {
    flex: 1,
  },
  showName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  host: {
    fontSize: 14,
    color: colors.textSecondary,
  },
});
