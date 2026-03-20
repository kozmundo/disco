
import React from 'react';
import { View, Text, StyleSheet, Pressable, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { IconSymbol } from './IconSymbol';
import { RadioChannel } from '@/types/radio';
import { colors } from '@/styles/commonStyles';

interface RadioChannelCardProps {
  channel: RadioChannel;
  isPlaying: boolean;
  onPress: () => void;
}

export default function RadioChannelCard({ channel, isPlaying, onPress }: RadioChannelCardProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
      ]}
    >
      <LinearGradient
        colors={channel.gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.gradient}
      >
        <View style={styles.content}>
          <View style={styles.textContainer}>
            <Text style={styles.channelName}>{channel.name}</Text>
            <Text style={styles.channelSubtitle}>{channel.subtitle}</Text>
          </View>
          <View style={styles.playButton}>
            <IconSymbol
              name={isPlaying ? 'pause.fill' : 'play.fill'}
              size={28}
              color={colors.text}
            />
          </View>
        </View>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
    borderRadius: 16,
    overflow: 'hidden',
    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.3)',
    elevation: 5,
  },
  pressed: {
    opacity: 0.8,
  },
  gradient: {
    padding: 20,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  textContainer: {
    flex: 1,
  },
  channelName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 4,
  },
  channelSubtitle: {
    fontSize: 12,
    color: colors.text,
    opacity: 0.9,
  },
  playButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
