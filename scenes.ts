export type Mood = 'smug' | 'angry' | 'worried' | 'calm';
export type Effect = 'receipt' | 'coins' | 'cake' | 'none';

export type Buddy = {label: string; x: number; color: string; mood: Mood};

export type SceneData = {
  year: string;
  title: string;
  caption: string;
  joke?: string;
  bg: string;
  effect: Effect;
  serious?: boolean;
  buddies: Buddy[];
};

// Countries are cartoon cubes. No real people are depicted.
export const SCENE_FRAMES = 180;

export const SCENES: SceneData[] = [
  {
    year: '1919',
    title: 'The Bill',
    caption:
      'World War I ends. The Treaty of Versailles blames Germany and demands reparations, land and army limits.',
    joke: 'Terms: no refunds, no returns, many pages.',
    bg: '#15324d',
    effect: 'receipt',
    buddies: [
      {label: 'Germany', x: -3, color: '#8d99a6', mood: 'worried'},
      {label: 'France', x: 2.6, color: '#3f7be0', mood: 'smug'},
      {label: 'Britain', x: 4.6, color: '#d1495b', mood: 'smug'},
    ],
  },
  {
    year: '1929',
    title: 'Everything Falls',
    caption:
      'The Wall Street crash starts the Great Depression. Jobs vanish worldwide and angry politics gain ground.',
    joke: 'Even the coins are heading for the exit.',
    bg: '#2b2147',
    effect: 'coins',
    buddies: [
      {label: 'USA', x: -3.2, color: '#4c6ef5', mood: 'worried'},
      {label: 'Germany', x: 3.2, color: '#8d99a6', mood: 'worried'},
    ],
  },
  {
    year: '1931-36',
    title: 'Nobody Steps In',
    caption:
      'Japan takes Manchuria, Italy invades Ethiopia, Germany re-militarizes the Rhineland. The League of Nations has little power to respond.',
    joke: 'The League answers with a very firm paperwork face.',
    bg: '#4a2c2a',
    effect: 'none',
    buddies: [
      {label: 'Japan', x: -4, color: '#f4f1f1', mood: 'angry'},
      {label: 'Italy', x: -0.2, color: '#2fa36b', mood: 'angry'},
      {label: 'Germany', x: 3.8, color: '#8d99a6', mood: 'angry'},
    ],
  },
  {
    year: '1938',
    title: 'Cake Diplomacy',
    caption:
      'At Munich, Britain and France agree that Germany takes the Sudetenland from Czechoslovakia, hoping to avoid war.',
    joke: 'Czechoslovakia was not invited to the meeting about Czechoslovakia.',
    bg: '#1d4a3f',
    effect: 'cake',
    buddies: [
      {label: 'Germany', x: -3.6, color: '#8d99a6', mood: 'smug'},
      {label: 'Britain', x: 2.6, color: '#d1495b', mood: 'worried'},
      {label: 'France', x: 4.6, color: '#3f7be0', mood: 'worried'},
    ],
  },
  {
    year: '1939',
    title: 'The Secret Handshake',
    caption:
      'Germany and the USSR sign a non-aggression pact. A secret protocol divides Eastern Europe between them.',
    joke: 'The fine print was very, very secret.',
    bg: '#40304f',
    effect: 'none',
    buddies: [
      {label: 'Germany', x: -3.4, color: '#8d99a6', mood: 'smug'},
      {label: 'USSR', x: 0.2, color: '#c0392b', mood: 'smug'},
      {label: 'Poland', x: 4, color: '#f2f2f2', mood: 'worried'},
    ],
  },
  {
    year: '1 Sept 1939',
    title: 'The War Begins',
    caption:
      'Germany invades Poland. Britain and France declare war two days later. World War II, which would cost tens of millions of lives, begins.',
    bg: '#0f1318',
    effect: 'none',
    serious: true,
    buddies: [
      {label: 'Poland', x: -2.4, color: '#f2f2f2', mood: 'calm'},
      {label: 'Britain', x: 1.6, color: '#d1495b', mood: 'calm'},
      {label: 'France', x: 3.6, color: '#3f7be0', mood: 'calm'},
    ],
  },
];
