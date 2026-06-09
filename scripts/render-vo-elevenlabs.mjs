import 'dotenv/config';
import fs from 'node:fs/promises';
import path from 'node:path';

// WGroup brand film v2 — ElevenLabs eleven_v3 voiceover.
// Renders the SAME English script in two voices (Brian + Matilda),
// each as a full mix and per-line files. Video track is shared and is
// NEVER re-rendered — only audio differs between the two masters.

const apiKey = process.env.ELEVEN_LABS_API_KEY;
if (!apiKey) throw new Error('ELEVEN_LABS_API_KEY not set in .env');

const MODEL_ID = 'eleven_v3';
const OUTPUT_FORMAT = 'mp3_44100_128';
const VOICE_SETTINGS = { stability: 0.5, similarity_boost: 0.8 };

const VOICES = {
  brian: 'nPczCjzI2devNBz1zQrb',
  matilda: 'XrExE9yKIg1WjnnlVkGX',
};

// [id, text] — v3 emotion tags inline. Keep tags sparing.
// v2.1: NO on-screen text anywhere — the voiceover narrates everything,
// including each division's solutions (per user). Division name appears
// visually as a full-screen card intro; the VO then explains it.
const lines = [
  ['s1', '[whispers] Industry is entering a new era, [pause] where technology, intelligence and creativity reshape how knowledge is shared.'],
  ['s2', '[confident] By combining engineering with creative thinking, WGroup builds next-generation solutions that transform industry knowledge.'],
  ['s4', '[confident] W-Quality. Where precision becomes intelligence. [pause] An integrated operating system, with AI-driven quality and process optimization.'],
  ['s6', 'W-DigiLab. Where data becomes decision. [pause] An operational intelligence platform, and blockchain products built for trust.'],
  ['s8', '[excited] W-Studio. Where ideas become influence. [pause] A corporate media engine, the BusyFlix streaming platform, an AI skill platform, and talent management.'],
  ['s10', '[confident] Three divisions. One vision. One signature of excellence.'],
  ['s12', '[whispers] WGroup. [pause] [confident] The art of transforming knowledge into excellence.'],
];

const baseDir = 'public/ad-render-v2/audio';

async function tts(voiceId, text, outFile) {
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=${OUTPUT_FORMAT}`,
    {
      method: 'POST',
      headers: { 'xi-api-key': apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, model_id: MODEL_ID, voice_settings: VOICE_SETTINGS }),
    },
  );
  if (!res.ok) throw new Error(`TTS failed (${res.status}): ${await res.text()}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(outFile, buf);
  console.log(`wrote ${outFile} (${buf.length} bytes)`);
}

for (const [voiceName, voiceId] of Object.entries(VOICES)) {
  const outDir = path.join(baseDir, voiceName);
  const perLineDir = path.join(outDir, 'per_line');
  await fs.mkdir(perLineDir, { recursive: true });

  // full mix (one paragraph — strip the non-spoken converge note)
  const fullText = lines.map(([, t]) => t).join(' ');
  await tts(voiceId, fullText, path.join(outDir, 'voiceover_full.mp3'));

  // per-line for granular replacement
  for (const [id, text] of lines) {
    await tts(voiceId, text, path.join(perLineDir, `${id}.mp3`));
  }
}

console.log('Done. Two voices rendered: brian, matilda.');
