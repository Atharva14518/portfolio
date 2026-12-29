// One audio graph belongs to the outer workstation. The CRT forwards input events.
export function workstationSound() {
  let context: AudioContext | undefined;
  let output: GainNode | undefined;
  let noise: AudioBuffer | undefined;
  let muted = false;
  function gain() {
    if (context && output)
      output.gain.setTargetAtTime(
        muted || document.hidden ? 0 : 1,
        context.currentTime,
        0.018,
      );
  }
  function start() {
    if (!context) {
      if (!window.AudioContext) return;
      context = new AudioContext();
      output = context.createGain();
      output.connect(context.destination);
      noise = context.createBuffer(
        1,
        context.sampleRate * 2,
        context.sampleRate,
      );
      const samples = noise.getChannelData(0);
      for (let i = 0; i < samples.length; i++)
        samples[i] = Math.random() * 2 - 1;
      const fan = context.createBufferSource();
      fan.buffer = noise;
      fan.loop = true;
      const filter = context.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 560;
      const level = context.createGain();
      level.gain.value = 0.065;
      fan.connect(filter).connect(level).connect(output);
      fan.start();
      gain();
    }
    if (context.state === "suspended") void context.resume().catch(() => {});
  }
  function tick(key = false) {
    if (!context || !output || !noise || muted || document.hidden) return;
    const now = context.currentTime;
    const source = context.createBufferSource();
    source.buffer = noise;
    const tone = context.createBiquadFilter();
    tone.type = "bandpass";
    tone.frequency.value = key ? 940 : 1700;
    const envelope = context.createGain();
    envelope.gain.setValueAtTime(key ? 0.13 : 0.28, now);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + 0.044);
    source.connect(tone).connect(envelope).connect(output);
    source.onended = () => {
      source.disconnect();
      tone.disconnect();
      envelope.disconnect();
    };
    source.start(now, Math.random());
    source.stop(now + 0.05);
  }
  return {
    start,
    tick,
    gain,
    mute(value: boolean) {
      muted = value;
      gain();
    },
    close() {
      if (context) void context.close().catch(() => {});
    },
  };
}
