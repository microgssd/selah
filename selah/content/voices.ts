/** Every recording exists once in each voice, in media/<id>/. Both are AI voices. */
export type VoiceId = 'anna' | 'thomas';
export const VOICES: { id: VoiceId; name: string; line: string }[] = [
  { id: 'anna', name: 'Anna', line: 'A warm, gentle woman’s voice' },
  { id: 'thomas', name: 'Thomas', line: 'A deep, unhurried man’s voice' },
];
export const toVoice = (v: unknown): VoiceId => (v === 'thomas' ? 'thomas' : 'anna');
