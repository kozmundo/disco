
export interface RadioChannel {
  id: string;
  name: string;
  subtitle: string;
  streamUrl: string;
  gradientColors: string[];
}

export const radioChannels: RadioChannel[] = [
  {
    id: '1',
    name: 'Disco Polo',
    subtitle: 'Dj Virtual',
    streamUrl: 'https://stream.rcs.revma.com/aw9uqyxy2tzuv',
    gradientColors: ['#29ABE2', '#4FC3F7'],
  },
  {
    id: '2',
    name: 'Club',
    subtitle: 'DjVirtual',
    streamUrl: 'https://stream.rcs.revma.com/aw9uqyxy2tzuv',
    gradientColors: ['#F26419', '#FF8A50'],
  },
  {
    id: '3',
    name: 'Lata 90"s',
    subtitle: 'Dj Virtual',
    streamUrl: 'https://stream.rcs.revma.com/aw9uqyxy2tzuv',
    gradientColors: ['#FF6B35', '#00D9FF'],
  },
  {
    id: '4',
    name: 'Polska Impreza',
    subtitle: 'Dj Virtual',
    streamUrl: 'https://stream.rcs.revma.com/aw9uqyxy2tzuv',
    gradientColors: ['#29ABE2', '#9C27B0'],
  },
  {
    id: '5',
    name: 'Disco Impreza',
    subtitle: 'Dj Virtual',
    streamUrl: 'https://stream.rcs.revma.com/aw9uqyxy2tzuv',
    gradientColors: ['#E91E63', '#9C27B0'],
  },
];
