import type { SymbolId } from '@/components/Symbol';

/** Night listening. Stories have their own words (sleep-text.ts); psalms are read from the Bible. */
export type Sleep = { id: string; name: string; line: string; symbol: SymbolId; psalm?: string; free?: boolean };
export const SLEEPS: Sleep[] = [
  { id: 'sleep-boat', name: 'The boat on the quiet sea', line: 'A fishing boat, a sleeping friend and a storm that stops', symbol: 'water', free: true },
  { id: 'sleep-shepherds', name: 'The shepherds’ night', line: 'Warm wool, slow stars and a hillside near Bethlehem', symbol: 'star' },
  { id: 'sleep-garden', name: 'The first evening', line: 'A garden at the end of the day, when everything was new', symbol: 'flower' },
  { id: 'sleep-ark', name: 'Rain on the roof', line: 'Inside the ark, with the animals settling down', symbol: 'ark' },
  { id: 'sleep-ladder', name: 'A stone for a pillow', line: 'Jacob sleeps outdoors and finds that God is there', symbol: 'steps' },
  { id: 'sleep-shore', name: 'Breakfast on the shore', line: 'A long night, a small fire and someone who kept it burning', symbol: 'fish' },
  { id: 'psalm-23', name: 'Psalm 23', line: 'The shepherd', symbol: 'path', psalm: 'Psalm 23', free: true },
  { id: 'psalm-4', name: 'Psalm 4', line: 'In peace I will lie down and sleep', symbol: 'moon', psalm: 'Psalm 4' },
  { id: 'psalm-121', name: 'Psalm 121', line: 'He who watches over you will not slumber', symbol: 'mountain', psalm: 'Psalm 121' },
  { id: 'psalm-131', name: 'Psalm 131', line: 'Like a child with its mother', symbol: 'heart', psalm: 'Psalm 131' },
  { id: 'psalm-91', name: 'Psalm 91', line: 'Under his wings', symbol: 'wings', psalm: 'Psalm 91' },
  { id: 'psalm-139', name: 'Psalm 139', line: 'Known, and held, wherever you go', symbol: 'dove', psalm: 'Psalm 139:1-18' },
];
