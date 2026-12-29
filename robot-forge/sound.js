export function createForgeSound() {
  let context;
  let engine;
  let gain;
  let filter;
  let actionTone;
  let actionGain;

  function unlock(on) {
    if (!on || !window.AudioContext || context?.state === 'running') return;
    if (navigator.userActivation?.isActive === false) return;
    try {
      context ??= new AudioContext();
      if (context.state === 'suspended') void context.resume().catch(() => {});
    } catch { /* The game remains playable without audio. */ }
  }

  function note(hz, duration, volume, on) {
    if (!on || context?.state !== 'running') return;
    const at = context.currentTime;
    const tone = context.createOscillator();
    const envelope = context.createGain();
    tone.type = 'triangle';
    tone.frequency.setValueAtTime(hz, at);
    tone.frequency.exponentialRampToValueAtTime(Math.max(28, hz * .37), at + duration);
    envelope.gain.setValueAtTime(volume, at);
    envelope.gain.exponentialRampToValueAtTime(.0001, at + duration);
    tone.connect(envelope).connect(context.destination);
    tone.start(at);
    tone.stop(at + duration);
  }

  function motor(robot, running, on, elapsed) {
    if (context?.state !== 'running') return;
    const at = context.currentTime;
    if (!running || !on || !robot?.body) {
      gain?.gain.setTargetAtTime(0, at, .055);
      actionGain?.gain.setTargetAtTime(0, at, .035);
      return;
    }
    if (!engine) {
      engine = context.createOscillator();
      engine.type = 'sawtooth';
      gain = context.createGain();
      gain.gain.value = 0;
      filter = context.createBiquadFilter();
      filter.type = 'lowpass';
      engine.connect(filter).connect(gain).connect(context.destination);
      engine.start();
      actionTone = context.createOscillator();
      actionGain = context.createGain();
      actionGain.gain.value = 0;
      actionTone.connect(actionGain).connect(context.destination);
      actionTone.start();
    }
    const action = robot.special;
    if (action) {
      const age = Math.max(0, elapsed - action.start);
      const type = robot.modules[action.index].part.type;
      const snap = type === 'vault' || type === 'punch';
      actionTone.type = ['drum','pendulum','claw'].includes(type) ? 'triangle' : 'sine';
      const pitch = action.speed != null ? 52 + action.speed * (type === 'drum' ? 114 : type === 'twins' ? 202 : 286)
        : type === 'claw' ? 170 + 95 * Math.cos(age * 8)
        : type === 'twins' ? 212 + 28 * Math.sin(age * 32)
        : type === 'pendulum' ? 62 + Math.max(0, .35 - age) * 590
        : type === 'punch' ? 72 + 195 * Math.exp(-age * 14)
        : snap ? 430 * Math.exp(-age * 9) + 52 : (type === 'drum' ? 126 : 310) * (1 - .75 * Math.exp(-age * 7));
      actionTone.frequency.setTargetAtTime(pitch, at, .025);
      actionGain.gain.setTargetAtTime(snap ? .044 * Math.exp(-age * 8) : action.spent ? .011 : .024, at, .02);
    } else actionGain.gain.setTargetAtTime(0, at, .07);
    const v = robot.body.linvel();
    const speed = Math.hypot(v.x, v.z);
    const drive = liveModule(robot.modules, 'drive')?.part.type;
    const base = { wheel: 47, omni: 58, track: 35, strider: 41, walker: 38, sprintwheel: 64, rollers: 54, crawler: 31 }[drive] ?? 35;
    const step = drive === 'strider' || drive === 'walker' ? .85 + Math.sin(elapsed * 17) * .15 : 1;
    engine.frequency.setTargetAtTime(base + speed * 7.5, at, .065);
    filter.frequency.setTargetAtTime(105 + speed * (drive === 'track' ? 45 : 56), at, .13);
    gain.gain.setTargetAtTime(drive && speed > .13 ? Math.min(.022, speed * .004) * step : 0, at, .07);
  }

  function say(line, on) {
    if (!on || context?.state !== 'running' || !window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
    const german = speechSynthesis.getVoices().find(voice => voice.localService && voice.lang.toLowerCase().startsWith('de'));
    if (!german) return;
    speechSynthesis.cancel();
    const phrase = new SpeechSynthesisUtterance(line);
    phrase.lang = german.lang;
    phrase.voice = german;
    phrase.pitch = .92;
    phrase.rate = 1.03;
    phrase.volume = .65;
    speechSynthesis.speak(phrase);
  }

  function quiet() {
    motor(null, false, false, 0);
    if (window.speechSynthesis?.speaking) speechSynthesis.cancel();
  }

  return { unlock, note, motor, say, quiet };
}
import { liveModule } from './workshop.js';

