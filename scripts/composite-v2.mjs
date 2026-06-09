#!/usr/bin/env node
// WGroup Brand Film v2.1 — compositor (VO-led edit)
// Structure: 12 Kling clips + 3 full-screen division CARD INTROS (W-Quality / W-DigiLab / W-Studio).
// Opening clips slowed for a cinematic open so the (now detailed) voiceover aligns to each division.
// NO on-screen text anywhere except the closing tagline + URL — the VO narrates everything.
// Close: clip 12's own resolved W is kept; tagline + URL fade in over it (no end-card, no logo overlay).
// Two audio masters (Brian / Matilda) share one video bed. First cut: no music. loudnorm -14 LUFS.

import { execFileSync } from 'node:child_process';
import { existsSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = '/Users/berke/Desktop/Developer/web/wgroup';
const V2 = join(ROOT, 'public/ad-render-v2');
const TMP = '/tmp/wg-comp';
mkdirSync(TMP, { recursive: true });
mkdirSync(join(V2, 'final'), { recursive: true });

const sh = (bin, args) => execFileSync(bin, args, { stdio: ['ignore', 'inherit', 'inherit'] });
const probe = (f) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString().trim());

// fonts (no-space temp paths)
const FONT_BOLD_SRC = '/System/Library/Fonts/Supplemental/Arial Bold.ttf';
const FONT_REG_SRC = '/System/Library/Fonts/Supplemental/Arial.ttf';
const FONT_BOLD = join(TMP, 'bold.ttf');
const FONT_REG = join(TMP, 'reg.ttf');
copyFileSync(existsSync(FONT_BOLD_SRC) ? FONT_BOLD_SRC : FONT_REG_SRC, FONT_BOLD);
copyFileSync(FONT_REG_SRC, FONT_REG);

const clip = (n) => join(V2, `scene-${String(n).padStart(2, '0')}/clip.mp4`);
const CARD = { Q: join(V2, 'references/W-Quality.png'), D: join(V2, 'references/W-Digilab.png'), S: join(V2, 'references/W-Studio.png') };

// ---- edit decision list: clips (with playback-speed factor) + full-screen card intros ----
const OPEN_SLOW = 1.4; // cinematic slow-down on opening clips; ~floor that still fits the ~63s VO
// Division card intros are now BAKED INTO clips 4/6/8 as Kling card->scene morphs
// (start frame = the real division card on a full-frame bg). No static card segments.
const SEG = [
  { kind: 'clip', n: 1, speed: OPEN_SLOW },
  { kind: 'clip', n: 2, speed: OPEN_SLOW },
  { kind: 'clip', n: 3, speed: OPEN_SLOW },
  { kind: 'clip', n: 4, speed: 1 },  // W-Quality card -> command center morph
  { kind: 'clip', n: 5, speed: 1 },
  { kind: 'clip', n: 6, speed: 1 },  // W-DigiLab card -> lab morph
  { kind: 'clip', n: 7, speed: 1 },
  { kind: 'clip', n: 8, speed: 1 },  // W-Studio card -> studio morph
  { kind: 'clip', n: 9, speed: 1 },
  { kind: 'clip', n: 10, speed: 1 },
  { kind: 'clip', n: 11, speed: 1 },
  { kind: 'clip', n: 12, speed: 1 },
];

const X264 = ['-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', '30', '-video_track_timebase', '90000'];

// ================= PASS A — build each segment as a normalized 1920x1080/30fps mp4 =================
const segFiles = [];
SEG.forEach((s, idx) => {
  const out = join(TMP, `seg${String(idx).padStart(2, '0')}.mp4`);
  if (s.kind === 'clip') {
    const vf = `scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1,setpts=${s.speed}*PTS,fps=30,format=yuv420p`;
    sh('ffmpeg', ['-y', '-loglevel', 'error', '-i', clip(s.n), '-filter_complex', `[0:v]${vf}[v]`, '-map', '[v]', '-an',
      '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', '30', out]);
  } else {
    // full-screen division card: blurred zoomed card as bg + sharp card centered, gentle fade in/out
    const fc = [
      `[0:v]split=2[a][b]`,
      `[a]scale=2400:-1,crop=1920:1080,gblur=sigma=42,eq=brightness=-0.34:saturation=0.85[bg]`,
      `[b]scale=-1:980[fg]`,
      `[bg][fg]overlay=(W-w)/2:(H-h)/2,fade=t=in:st=0:d=0.35,fade=t=out:st=${(s.dur - 0.3).toFixed(2)}:d=0.3,fps=30,setsar=1,format=yuv420p[v]`,
    ].join(';');
    sh('ffmpeg', ['-y', '-loglevel', 'error', '-loop', '1', '-t', String(s.dur), '-i', s.card,
      '-filter_complex', fc, '-map', '[v]', '-an', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-r', '30', out]);
  }
  segFiles.push(out);
});

// boundaries
const segDur = segFiles.map(probe);
const B = [0];
segDur.forEach((d) => B.push(B[B.length - 1] + d));
const END = B[B.length - 1];
console.log('segments:', SEG.map((s, i) => `${s.kind === 'clip' ? 'c' + s.n + (s.speed !== 1 ? '@' + s.speed : '') : s.label}=${segDur[i].toFixed(2)}`).join('  '));
console.log('cuts:', B.map((b) => b.toFixed(1)).join(', '));
console.log('TOTAL', END.toFixed(2), 's');

// ================= PASS B — concat segments (stream copy) =================
const BED = join(TMP, 'bed.mp4');
{
  const list = join(TMP, 'concat.txt');
  writeFileSync(list, segFiles.map((f) => `file '${f}'`).join('\n'));
  sh('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', BED]);
  console.log('PASS B bed ->', probe(BED).toFixed(2), 's');
}

// ================= PASS C — closing tagline + URL only (no other on-screen text) =================
const VIDEO = join(V2, 'video_final.mp4');
{
  const tf = (name, txt) => { const p = join(TMP, name); writeFileSync(p, txt); return p; };
  const txtTag = tf('tag.txt', 'The Art of Transforming Knowledge into Excellence');
  const txtUrl = tf('url.txt', 'wgroupgmbh.eu');
  const tagIn = (END - 5.6).toFixed(2);
  const urlIn = (END - 5.0).toFixed(2);
  const af = (st, d) => `if(lt(t,${st}),0,if(lt(t,${st}+${d}),(t-${st})/${d},1))`;
  const fc = [
    `[0:v]drawtext=fontfile=${FONT_BOLD}:textfile=${txtTag}:fontcolor=0x0a2342:fontsize=46:x=(w-text_w)/2:y=h*0.74:alpha='${af(tagIn, 0.6)}':enable='gte(t,${tagIn})'[t1]`,
    `[t1]drawtext=fontfile=${FONT_REG}:textfile=${txtUrl}:fontcolor=0x0a2342:fontsize=34:x=(w-text_w)/2:y=h*0.83:alpha='${af(urlIn, 0.6)}':enable='gte(t,${urlIn})'[v]`,
  ].join(';');
  sh('ffmpeg', ['-y', '-loglevel', 'error', '-stats', '-i', BED, '-filter_complex', fc, '-map', '[v]',
    '-c:v', 'libx264', '-crf', '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', VIDEO]);
  console.log('PASS C video_final ->', probe(VIDEO).toFixed(2), 's');
}

// ================= PASS D — audio masters (per voice) =================
// VO-led delays (ms) tuned to the slowed-open structure so each division line sits over its scenes.
// division VO lines synced to their card-morph cuts (c4@21.2 c6@31.3 c8@41.3 at OPEN_SLOW=1.4)
const DELAYS = { s1: 2000, s2: 11000, s4: 21400, s6: 31500, s8: 41500, s10: 53000, s12: 57500 };
const LINES = ['s1', 's2', 's4', 's6', 's8', 's10', 's12'];
const BGM = join(V2, 'audio/bgm.mp3'); // background bed (reused from v1 campaign), ducked under VO
const hasBgm = existsSync(BGM);
const endStr = END.toFixed(2);
for (const voice of ['brian', 'matilda']) {
  const files = LINES.map((s) => join(V2, `audio/${voice}/per_line/${s}.mp3`));
  for (const f of files) if (!existsSync(f)) { console.error('MISSING vo:', f); process.exit(1); }
  const ins = files.flatMap((f) => ['-i', f]);
  const delayChain = LINES.map((s, i) => `[${i + 1}:a]adelay=${DELAYS[s]}:all=1[a${s}]`).join(';');
  const voMix = LINES.map((s) => `[a${s}]`).join('') + `amix=inputs=${LINES.length}:duration=longest:normalize=0,aformat=channel_layouts=stereo[vomix]`;
  let fc, mapA;
  if (hasBgm) {
    const bgmIdx = LINES.length + 1; // 0=video, 1..7=VO lines, 8=bgm
    fc = [
      delayChain,
      voMix,
      `[vomix]asplit=2[vo][vk]`,
      `[vk]apad,atrim=0:${endStr}[vokey]`, // pad sidechain key to full length so bgm isn't cut at last VO line
      `[${bgmIdx}:a]atrim=0:${endStr},aformat=channel_layouts=stereo,volume=0.26,afade=t=in:st=0:d=2,afade=t=out:st=${(END - 2).toFixed(2)}:d=2[bgmraw]`,
      `[bgmraw][vokey]sidechaincompress=threshold=0.04:ratio=8:attack=20:release=450[bgmduck]`,
      `[vo][bgmduck]amix=inputs=2:duration=longest:normalize=0[premix]`,
      `[premix]apad,atrim=0:${endStr},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[aout]`,
    ].join(';');
  } else {
    fc = `${delayChain};${voMix};[vomix]apad,atrim=0:${endStr},loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[aout]`;
  }
  const out = join(V2, `final/master_${voice}.mp4`);
  const extraIns = hasBgm ? ['-i', BGM] : [];
  sh('ffmpeg', ['-y', '-loglevel', 'error', '-stats', '-i', VIDEO, ...ins, ...extraIns,
    '-filter_complex', fc, '-map', '0:v', '-map', '[aout]',
    '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2', out]);
  console.log(`PASS D master_${voice} (bgm:${hasBgm}) ->`, probe(out).toFixed(2), 's');
}
console.log('\nDONE.', join(V2, 'final'));
