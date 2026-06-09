#!/usr/bin/env node
// WGroup Brand Film v3 — builds 4 distinct full films from a clip pool.
// Flow per film: logo-open -> opening -> W-Quality(brand->world) -> W-DigiLab -> W-Studio -> converge -> logo-close.
// Division VO lines align to their morph-clip starts; no audio gaps (bgm fills), no cut-off (close freeze-extends to VO end).
// Kling3 clips only. Full VO (per voice) + ducked music. 48kHz stereo, loudnorm -14.

import { execFileSync } from 'node:child_process';
import { existsSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = '/Users/berke/Desktop/Developer/web/wgroup';
const V3 = join(ROOT, 'public/ad-render-v3');
const REF = join(V3, 'references');
const CLIPS = join(V3, 'clips');
const TMP = '/tmp/wg-v3';
mkdirSync(TMP, { recursive: true });
mkdirSync(join(V3, 'final'), { recursive: true });

const sh = (b, a) => execFileSync(b, a, { stdio: ['ignore', 'inherit', 'inherit'] });
const probe = (f) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim());

const FONT_BOLD = join(TMP, 'bold.ttf');
const FONT_REG = join(TMP, 'reg.ttf');
copyFileSync('/System/Library/Fonts/Supplemental/Arial Bold.ttf', FONT_BOLD);
copyFileSync('/System/Library/Fonts/Supplemental/Arial.ttf', FONT_REG);

const BGM = join(REF, 'bgm.mp3');
const LINES = ['s1', 's2', 's4', 's6', 's8', 's10', 's12'];
const GAP = 0.4;

// 4 distinct films (user picks: WQ q5/q7, WS w3/w5/w7; WD d1/d8)
const FILMS = [
  { name: 'V1_brian', voice: 'brian', opening: 'op_towers', wq: 'wq_q5', wd: 'wd_d1', ws: 'ws_w3' },
  { name: 'V2_matilda', voice: 'matilda', opening: 'op_portal', wq: 'wq_q7', wd: 'wd_d8', ws: 'ws_w5' },
  { name: 'V3_brian', voice: 'brian', opening: 'op_braid', wq: 'wq_q5', wd: 'wd_d8', ws: 'ws_w7' },
  { name: 'V4_matilda', voice: 'matilda', opening: 'op_towers', wq: 'wq_q7', wd: 'wd_d1', ws: 'ws_w3' },
];

// segment playback-speed factors: slow opening + converge + close so the (long) VO fits with no end-freeze
const SEG_SPEED = [1, 1.4, 1, 1, 1, 1.4, 1.4]; // logo_open, opening, wq, wd, ws, converge, close
const norm = (inp, out, speed = 1) => sh('ffmpeg', ['-y', '-loglevel', 'error', '-i', inp,
  '-filter_complex', `[0:v]scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1,setpts=${speed}*PTS,fps=30,format=yuv420p[v]`,
  '-map', '[v]', '-an', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', '30', out]);

function buildFilm(film) {
  console.log(`\n=== ${film.name} ===`);
  const seg = [
    join(REF, 'logo_open.mp4'),
    join(CLIPS, `${film.opening}.mp4`),
    join(CLIPS, `${film.wq}.mp4`),
    join(CLIPS, `${film.wd}.mp4`),
    join(CLIPS, `${film.ws}.mp4`),
    join(REF, 'converge.mp4'),
    join(REF, 'logo_close.mp4'),
  ];
  for (const s of seg) if (!existsSync(s)) { console.error('MISSING clip:', s); process.exit(1); }

  // normalize segments
  const nseg = seg.map((s, i) => { const o = join(TMP, `${film.name}_seg${i}.mp4`); norm(s, o, SEG_SPEED[i]); return o; });
  const segDur = nseg.map(probe);
  const B = [0]; segDur.forEach((d) => B.push(B[B.length - 1] + d));
  const bedLen = B[7];
  const closeStart = B[6];

  // VO per-line durations + adaptive placement (align to segment start, never overlap previous)
  const voFiles = LINES.map((s) => join(ROOT, `public/ad-render-v2/audio/${film.voice}/per_line/${s}.mp3`));
  for (const f of voFiles) if (!existsSync(f)) { console.error('MISSING vo:', f); process.exit(1); }
  const voDur = voFiles.map(probe);
  const segStartForLine = [2, B[1], B[2], B[3], B[4], B[5], B[6]];
  const starts = [];
  for (let i = 0; i < LINES.length; i++) {
    const prevEnd = i === 0 ? 0 : starts[i - 1] + voDur[i - 1];
    starts[i] = Math.max(i === 0 ? 2 : prevEnd + GAP, segStartForLine[i]);
  }
  const voEnd = starts[LINES.length - 1] + voDur[LINES.length - 1];
  const END = Math.max(bedLen, voEnd + 1.2);
  const freeze = Math.max(0, END - bedLen);
  console.log(`  segDur: ${segDur.map((d) => d.toFixed(1)).join(',')}  bed=${bedLen.toFixed(1)} voEnd=${voEnd.toFixed(1)} END=${END.toFixed(2)} freeze=${freeze.toFixed(1)}`);
  console.log(`  VO starts: ${LINES.map((s, i) => `${s}@${starts[i].toFixed(1)}`).join(' ')}`);

  // concat
  const list = join(TMP, `${film.name}_list.txt`);
  writeFileSync(list, nseg.map((f) => `file '${f}'`).join('\n'));
  const bed = join(TMP, `${film.name}_bed.mp4`);
  sh('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', bed]);

  // freeze-extend + tagline/url overlay (close window)
  const tf = (n, t) => { const p = join(TMP, `${film.name}_${n}.txt`); writeFileSync(p, t); return p; };
  const txtTag = tf('tag', 'The Art of Transforming Knowledge into Excellence');
  const txtUrl = tf('url', 'wgroupgmbh.eu');
  const tagIn = (closeStart + 1.2).toFixed(2);
  const urlIn = (closeStart + 1.8).toFixed(2);
  const af = (st, d) => `if(lt(t,${st}),0,if(lt(t,${st}+${d}),(t-${st})/${d},1))`;
  const vf = [
    freeze > 0.05 ? `[0:v]tpad=stop_mode=clone:stop_duration=${freeze.toFixed(2)}[bz]` : `[0:v]copy[bz]`,
    `[bz]drawtext=fontfile=${FONT_BOLD}:textfile=${txtTag}:fontcolor=white:fontsize=46:x=(w-text_w)/2:y=h*0.80:shadowcolor=0x000000cc:shadowx=2:shadowy=2:alpha='${af(tagIn, 0.6)}':enable='gte(t,${tagIn})'[t1]`,
    `[t1]drawtext=fontfile=${FONT_REG}:textfile=${txtUrl}:fontcolor=white:fontsize=32:x=(w-text_w)/2:y=h*0.89:shadowcolor=0x000000cc:shadowx=2:shadowy=2:alpha='${af(urlIn, 0.6)}':enable='gte(t,${urlIn})'[v]`,
  ].join(';');
  const video = join(TMP, `${film.name}_video.mp4`);
  sh('ffmpeg', ['-y', '-loglevel', 'error', '-stats', '-i', bed, '-filter_complex', vf, '-map', '[v]',
    '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-t', END.toFixed(2), video]);

  // audio: VO (delayed) + ducked bgm -> loudnorm 48k stereo
  const ins = voFiles.flatMap((f) => ['-i', f]);
  const delayChain = LINES.map((s, i) => `[${i + 1}:a]adelay=${Math.round(starts[i] * 1000)}:all=1[a${s}]`).join(';');
  const voMix = LINES.map((s) => `[a${s}]`).join('') + `amix=inputs=${LINES.length}:duration=longest:normalize=0,aformat=channel_layouts=stereo[vomix]`;
  const bgmIdx = LINES.length + 1;
  const endS = END.toFixed(2);
  const af2 = [
    delayChain, voMix,
    `[vomix]apad,atrim=0:${endS}[vofull]`,
    `[vofull]asplit=2[vo][vokey]`,
    `[${bgmIdx}:a]atrim=0:${endS},aformat=channel_layouts=stereo,volume=0.24,afade=t=in:st=0:d=2,afade=t=out:st=${(END - 2).toFixed(2)}:d=2[bgmraw]`,
    `[bgmraw][vokey]sidechaincompress=threshold=0.04:ratio=8:attack=20:release=450[bgmduck]`,
    `[vo][bgmduck]amix=inputs=2:duration=longest:normalize=0[premix]`,
    `[premix]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[aout]`,
  ].join(';');
  const out = join(V3, `final/${film.name}.mp4`);
  sh('ffmpeg', ['-y', '-loglevel', 'error', '-stats', '-i', video, ...ins, '-i', BGM,
    '-filter_complex', af2, '-map', '0:v', '-map', '[aout]',
    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2', out]);
  console.log(`  -> ${out}  (${probe(out).toFixed(2)}s)`);
}

const only = process.argv[2]; // optional: build a single film by name
for (const f of FILMS) { if (!only || f.name === only) buildFilm(f); }
console.log('\nDONE. Films in', join(V3, 'final'));
