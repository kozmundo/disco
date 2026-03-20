
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, Platform } from 'react-native';
import { Stack } from 'expo-router';
import { colors } from '@/styles/commonStyles';
import { IconSymbol } from '@/components/IconSymbol';

export default function SettingsScreen() {
  const [notifications, setNotifications] = React.useState(true);
  const [autoPlay, setAutoPlay] = React.useState(false);
  const [highQuality, setHighQuality] = React.useState(true);

  return (
    <>
      {Platform.OS === 'ios' && (
        <Stack.Screen
          options={{
            title: 'Ustawienia',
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
          <Text style={styles.title}>Ustawienia</Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Odtwarzanie</Text>
            
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <IconSymbol name="play.circle.fill" size={24} color={colors.primary} />
                <View style={styles.settingText}>
                  <Text style={styles.settingLabel}>Automatyczne odtwarzanie</Text>
                  <Text style={styles.settingDescription}>Rozpocznij odtwarzanie przy uruchomieniu</Text>
                </View>
              </View>
              <Switch
                value={autoPlay}
                onValueChange={setAutoPlay}
                trackColor={{ false: colors.textSecondary, true: colors.primary }}
                thumbColor={colors.text}
              />
            </View>

            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <IconSymbol name="waveform" size={24} color={colors.primary} />
                <View style={styles.settingText}>
                  <Text style={styles.settingLabel}>Wysoka jakość</Text>
                  <Text style={styles.settingDescription}>Lepsza jakość dźwięku (więcej danych)</Text>
                </View>
              </View>
              <Switch
                value={highQuality}
                onValueChange={setHighQuality}
                trackColor={{ false: colors.textSecondary, true: colors.primary }}
                thumbColor={colors.text}
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Powiadomienia</Text>
            
            <View style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <IconSymbol name="bell.fill" size={24} color={colors.primary} />
                <View style={styles.settingText}>
                  <Text style={styles.settingLabel}>Powiadomienia</Text>
                  <Text style={styles.settingDescription}>Otrzymuj powiadomienia o nowych audycjach</Text>
                </View>
              </View>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: colors.textSecondary, true: colors.primary }}
                thumbColor={colors.text}
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>O aplikacji</Text>
            
            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Wersja</Text>
              <Text style={styles.infoValue}>1.0.0</Text>
            </View>

            <View style={styles.infoItem}>
              <Text style={styles.infoLabel}>Kontakt</Text>
              <Text style={styles.infoValue}>info@radioapp.pl</Text>
            </View>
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 24,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 16,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  settingItem: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 12,
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  infoItem: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  infoValue: {
    fontSize: 16,
    color: colors.textSecondary,
  },
});
