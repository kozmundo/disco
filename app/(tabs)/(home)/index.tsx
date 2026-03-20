
import React from 'react';
import { Stack } from 'expo-router';
import { ScrollView, StyleSheet, View, Text, Platform, Image } from 'react-native';
import { colors } from '@/styles/commonStyles';
import RadioChannelCard from '@/components/RadioChannelCard';
import { radioChannels } from '@/types/radio';
import { useRadioPlayer } from '@/hooks/useRadioPlayer';

export default function HomeScreen() {
  const { currentChannel, isPlaying, playChannel } = useRadioPlayer();

  return (
    <>
      {Platform.OS === 'ios' && (
        <Stack.Screen
          options={{
            title: 'Radio Player',
            headerStyle: {
              backgroundColor: colors.background,
            },
            headerTintColor: colors.text,
          }}
        />
      )}
      <View style={styles.container}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={[
            styles.scrollContent,
            Platform.OS !== 'ios' && styles.scrollContentWithTabBar,
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <View style={styles.topRow}>
              <Image
                source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&h=120&fit=crop' }}
                style={styles.avatar}
                resizeMode="cover"
              />
              <View style={styles.logoContainer}>
                <Image
                  source={require('@/assets/images/2139833e-9d6e-427e-96e5-4e997a5f0c62.png')}
                  style={styles.logo}
                  resizeMode="contain"
                />
              </View>
            </View>
            <Text style={styles.headerTitle}>ŚWIAT MUZYKI KLUBOWEJ</Text>
          </View>

          <View style={styles.channelsContainer}>
            {radioChannels.map((channel) => (
              <RadioChannelCard
                key={channel.id}
                channel={channel}
                isPlaying={currentChannel?.id === channel.id && isPlaying}
                onPress={() => playChannel(channel)}
              />
            ))}
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerTitle}>Pozdrowienia</Text>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 20,
  },
  scrollContentWithTabBar: {
    paddingBottom: 100,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginBottom: 16,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: colors.primary,
    marginRight: 20,
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 180,
    height: 180,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
    letterSpacing: 1,
  },
  channelsContainer: {
    marginBottom: 32,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  footerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
});
