#!/usr/bin/env bash
# Final mix: voice 100% (gain-matched, limited), music 12% (within user 10-15%),
# procedural SFX ~8% at narrative beats. Video + audio -> v1 mp4.
set -euo pipefail
VA=/workspace/app/aot-part01/Attack_on_Titan_Part_01/audio/voiceover.mp3
MA=/workspace/app/aot-part01/Attack_on_Titan_Part_01/audio/background_music.mp3
VID=/workspace/app/aot-part01/work/v2_video_only.mp4
SFX=/workspace/app/aot-part01/work/sfx
OUT=${1:-/workspace/app/aot-part01/versions/AoT_Part01_v1.mp4}
mkdir -p "$(dirname "$OUT")"

# -20dB ≈ 10%, -18dB ≈ 12.6%, -16.5dB ≈ 15% ; SFX defaults -22dB ≈ 8% (impact hotter, still < voice)
ffmpeg -y -v error -i "$VA" -i "$MA" \
  -i "$SFX/wind_amb.wav" -i "$SFX/rumble_riser.wav" -i "$SFX/gate_impact.wav" \
  -i "$SFX/whoosh.wav" -i "$SFX/chaos_bed.wav" -i "$SFX/soft_accent.wav" \
  -filter_complex "\
[0:a]aresample=48000,volume=5dB,alimiter=limit=0.89:level=false,asplit=2[voice][voicekey];\
[1:a]atrim=0:74,asetpts=PTS-STARTPTS,volume=-18dB,afade=t=out:st=69.5:d=2.8[music];\
[2:a]volume=-24dB[wind];\
[3:a]adelay=39200|39200,volume=-15dB[riser];\
[4:a]adelay=44440|44440,volume=-14dB,atrim=0:4.5[impact];\
[5:a]asplit=5[w1][w2][w3][w4][w5];\
[w1]adelay=9080|9080,volume=-26dB[wa];[w2]adelay=15780|15780,volume=-26dB[wb];\
[w3]adelay=28360|28360,volume=-26dB[wc];[w4]adelay=64510|64510,volume=-26dB[wd];\
[w5]adelay=20320|20320,volume=-28dB[we];\
[6:a]adelay=50960|50960,volume=-13dB[chaos];\
[7:a]asplit=4[a1][a2][a3][a4];\
[a1]adelay=56400|56400,volume=-24dB[aa];[a2]adelay=59000|59000,volume=-24dB[ab];\
[a3]adelay=61450|61450,volume=-24dB[ac];[a4]adelay=70820|70820,volume=-22dB[ad];\
[music][wind][riser][impact][wa][wb][wc][wd][we][chaos][aa][ab][ac][ad]amix=inputs=14:duration=first:normalize=0[mixbed];\
[mixbed][voicekey]sidechaincompress=threshold=0.02:ratio=4:attack=20:release=250:makeup=1[ducked];\
[ducked][voice]amix=inputs=2:duration=first:normalize=0,atrim=0:72.28,alimiter=limit=0.95[aout]" \
  -map "[aout]" -c:a aac -b:a 160k /tmp/voice_plus_bed.m4a

ffmpeg -y -v error -i "$VID" -i /tmp/voice_plus_bed.m4a -map 0:v -map 1:a \
  -c:v copy -c:a copy -movflags +faststart "$OUT"
echo "DONE $OUT"
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate -of default=noprint_wrappers=1 "$OUT"
