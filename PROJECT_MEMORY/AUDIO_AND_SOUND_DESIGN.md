# AUDIO AND SOUND DESIGN (verified defaults, Parts 01-07)

- Voiceover supplied by user = master. Probe first (ffprobe): duration/codec/levels. <90s -> report
  exact duration + ask (waiver precedents P01/P04/P05 recorded in each story's solids.ts).
- Mix (set.tsx AUDIO): voice 1.0 · music 0.12-0.15 (gate cap 0.15; user range 10-15%, P07 prompt 10-18%
  guideline — stay ≤0.15) · each SFX ≤0.08 (gate hard cap) at exact beat timestamps.
- SFX generation (numpy, 48k mono): wind (FFT lowpass+LFO), riser (sine sweep+drop), impact
  (sub pitch-drop+burst+cracks+debris), whoosh (band sweep), titan steps (55->30Hz thumps),
  chaos (noise+footstep thuds+rumble), murmur (filtered noise swells), wood knocks/creaks,
  belt clicks (metallic chirps), fail thud, soft accent (196/294/392Hz). Normalize peaks ≈-3dB.
- Supplied SFX (Part 06/07 packages): verify by probe; label REUSED in reports; never present
  another part's narration as new VO. Music track Parts 01-07 = same file (md5 8b236ae...).
- Final mix check: loudnorm integrated ≈ -23 LUFS voice-led, TP ≤ -1 dB, no clipping; SFX synced to visible action.
