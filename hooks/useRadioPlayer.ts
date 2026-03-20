
import { useState, useEffect, useCallback } from 'react';
import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { RadioChannel } from '@/types/radio';

export function useRadioPlayer() {
  const [currentChannel, setCurrentChannel] = useState<RadioChannel | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const player = useAudioPlayer(currentChannel?.streamUrl || null);
  const status = useAudioPlayerStatus(player);

  useEffect(() => {
    console.log('Player status:', status);
  }, [status]);

  const playChannel = useCallback(async (channel: RadioChannel) => {
    try {
      setIsLoading(true);
      console.log('Playing channel:', channel.name);
      
      if (currentChannel?.id === channel.id) {
        if (status.playing) {
          player.pause();
        } else {
          player.play();
        }
      } else {
        setCurrentChannel(channel);
        if (currentChannel) {
          player.replace(channel.streamUrl);
        }
        setTimeout(() => {
          player.play();
        }, 100);
      }
    } catch (error) {
      console.error('Error playing channel:', error);
    } finally {
      setIsLoading(false);
    }
  }, [currentChannel, status.playing, player]);

  const stopPlayback = useCallback(() => {
    player.pause();
    setCurrentChannel(null);
  }, [player]);

  return {
    currentChannel,
    isPlaying: status.playing,
    isLoading: isLoading || status.isBuffering,
    playChannel,
    stopPlayback,
  };
}
