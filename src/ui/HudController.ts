import { CameraMode, LightingMood } from '../types';

export interface HudCallbacks {
  onCameraChange: (mode: CameraMode) => void;
  onMoodChange: (mood: LightingMood) => void;
  onTogglePlay: () => boolean;
  onToggleSlowMo: () => boolean;
  onRingBell: () => void;
  onToggleAudio: () => boolean;
}

export class HudController {
  private readonly fpsEl = document.getElementById('fps-readout')!;
  private readonly playBtn = document.getElementById('play-btn')!;
  private readonly slowmoBtn = document.getElementById('slowmo-btn')!;
  private readonly audioBtn = document.getElementById('audio-btn')!;
  private readonly toggleUiBtn = document.getElementById('toggle-ui-btn')!;
  private readonly camButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('#camera-group .hud-btn'));
  private readonly moodButtons = Array.from(document.querySelectorAll<HTMLButtonElement>('#mood-group .hud-btn'));

  private frameCount = 0;
  private fpsAccum = 0;

  constructor(private readonly cb: HudCallbacks) {
    for (const btn of this.camButtons) {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.cam as CameraMode;
        this.setActiveCamera(mode);
        this.cb.onCameraChange(mode);
      });
    }

    for (const btn of this.moodButtons) {
      btn.addEventListener('click', () => {
        const mood = btn.dataset.mood as LightingMood;
        this.setActiveMood(mood);
        this.cb.onMoodChange(mood);
      });
    }

    this.playBtn.addEventListener('click', () => {
      const playing = this.cb.onTogglePlay();
      this.setPlaying(playing);
    });

    this.slowmoBtn.addEventListener('click', () => {
      const slow = this.cb.onToggleSlowMo();
      this.slowmoBtn.classList.toggle('active', slow);
      this.slowmoBtn.textContent = slow ? '🎞️ 0.35× 慢放' : '🎞️ 慢动作';
    });

    document.getElementById('bell-btn')!.addEventListener('click', () => {
      this.cb.onRingBell();
    });

    this.audioBtn.addEventListener('click', () => {
      const on = this.cb.onToggleAudio();
      this.audioBtn.classList.toggle('active', on);
      this.audioBtn.textContent = on ? '🔊 音效开' : '🔇 音效';
    });

    this.toggleUiBtn.addEventListener('click', () => {
      this.toggleUiClean();
    });

    // 便捷无障碍快捷键
    window.addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const key = e.key.toLowerCase();
      if (key === '1') this.selectCamera('follow');
      else if (key === '2') this.selectCamera('overview');
      else if (key === '3') this.selectCamera('portrait');
      else if (key === '4') this.selectCamera('drivetrain');
      else if (key === '5') this.selectCamera('orbit');
      else if (key === ' ') {
        e.preventDefault();
        const playing = this.cb.onTogglePlay();
        this.setPlaying(playing);
      } else if (key === 'b') {
        this.cb.onRingBell();
      } else if (key === 'h') {
        this.toggleUiClean();
      }
    });
  }

  public selectCamera(mode: CameraMode): void {
    this.setActiveCamera(mode);
    this.cb.onCameraChange(mode);
  }

  public setActiveCamera(mode: CameraMode): void {
    for (const btn of this.camButtons) {
      btn.classList.toggle('active', btn.dataset.cam === mode);
    }
  }

  public setActiveMood(mood: LightingMood): void {
    for (const btn of this.moodButtons) {
      btn.classList.toggle('active', btn.dataset.mood === mood);
    }
  }

  public setPlaying(playing: boolean): void {
    this.playBtn.textContent = playing ? '⏸ 暂停' : '▶ 继续';
    this.playBtn.classList.toggle('active', !playing);
  }

  public setUiHidden(hidden: boolean): void {
    document.body.classList.toggle('ui-hidden', hidden);
    this.toggleUiBtn.textContent = hidden ? '显示控制' : '纯净画面';
  }

  public toggleUiClean(): void {
    const next = !document.body.classList.contains('ui-hidden');
    this.setUiHidden(next);
  }

  public hideLoader(): void {
    const el = document.getElementById('loading-overlay');
    if (el) el.classList.add('ready');
  }

  public tickFps(dt: number): void {
    this.frameCount++;
    this.fpsAccum += dt;
    if (this.fpsAccum >= 0.45) {
      const fps = Math.round(this.frameCount / this.fpsAccum);
      this.fpsEl.textContent = `${fps} FPS`;
      this.frameCount = 0;
      this.fpsAccum = 0;
    }
  }
}
