// Synthesizes a soothing Islamic harmonic chime or alarm using Web Audio API
let activeAudioCtx: AudioContext | null = null;
let activeAlarmInterval: NodeJS.Timeout | null = null;

export function playIslamicChime() {
  if (typeof window === "undefined") return;

  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 (Bright sky-like celestial chord)

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.12);

      gain.gain.setValueAtTime(0, ctx.currentTime + idx * 0.12);
      gain.gain.linearRampToValueAtTime(0.25, ctx.currentTime + idx * 0.12 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.12 + 1.8);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + idx * 0.12);
      osc.stop(ctx.currentTime + idx * 0.12 + 2.0);
    });
  } catch (err) {
    console.error("Audio playback error:", err);
  }
}

// 30-Minute Continuous Alarm player with Stop capability
export function startContinuousAlarm(onTick?: () => void) {
  if (typeof window === "undefined") return;
  stopContinuousAlarm();

  playIslamicChime();
  if (onTick) onTick();

  activeAlarmInterval = setInterval(() => {
    playIslamicChime();
    if (onTick) onTick();
  }, 4000); // repeats every 4 seconds until stopped
}

export function stopContinuousAlarm() {
  if (activeAlarmInterval) {
    clearInterval(activeAlarmInterval);
    activeAlarmInterval = null;
  }
  if (activeAudioCtx) {
    try {
      activeAudioCtx.close();
    } catch {}
    activeAudioCtx = null;
  }
}

// Request and send browser notification
export async function requestNotificationPermission(): Promise<boolean> {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return false;
  }

  if (Notification.permission === "granted") {
    return true;
  }

  if (Notification.permission !== "denied") {
    const perm = await Notification.requestPermission();
    return perm === "granted";
  }

  return false;
}

export function sendBrowserNotification(title: string, body: string, iconUrl = "/manifest.json") {
  if (typeof window === "undefined" || !("Notification" in window)) return;

  if (Notification.permission === "granted") {
    try {
      new Notification(title, {
        body,
        icon: iconUrl,
        badge: iconUrl,
        silent: false,
      });
      playIslamicChime();
    } catch (e) {
      console.error("Notification trigger error:", e);
    }
  }
}
