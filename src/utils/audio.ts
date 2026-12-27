/**
 * 纯 Web Audio API 程序化电影级海滨音效引擎（零外部音频资源依赖）
 * - 柔和海浪潮汐呼吸声（带低频滤波摆动）
 * - 复古黄铜自行车双片摇铃（双模态金属阻尼泛音）
 * - 花鼓滑行棘轮哒哒声 & 木栈道轮胎滚过木板的温暖敲击感
 * - 远方海鸥清鸣
 */
export class CoastalAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oceanFilter: BiquadFilterNode | null = null;
  private oceanGain: GainNode | null = null;
  private enabled = false;
  private tickAccumulator = 0;
  private plankAccumulator = 0;
  private gullTimer = 6;

  public toggle(): boolean {
    if (!this.ctx) {
      this.init();
    }
    this.enabled = !this.enabled;
    if (this.ctx && this.masterGain) {
      if (this.enabled && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(this.enabled ? 0.55 : 0.0, now, 0.18);
    }
    return this.enabled;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private init(): void {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    this.ctx = ctx;

    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    this.masterGain = master;

    // 创建 4 秒循环粉红噪声缓冲作为海浪基底
    const length = ctx.sampleRate * 4;
    const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
        b6 = white * 0.115926;
      }
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    filter.Q.value = 0.7;

    const oceanGain = ctx.createGain();
    oceanGain.gain.value = 0.34;

    noise.connect(filter);
    filter.connect(oceanGain);
    oceanGain.connect(master);
    noise.start();

    this.oceanFilter = filter;
    this.oceanGain = oceanGain;
  }

  /**
   * 经典复古黄铜车铃：两次清脆“叮-铃”敲击，带金属高频泛音与自然长尾共振
   */
  public ringBell(): void {
    if (!this.ctx) this.init();
    if (!this.ctx || !this.masterGain) return;
    if (this.ctx.state === 'suspended') void this.ctx.resume();

    // 即使静音模式，手动按铃也短暂响一声让用户有清晰反馈
    const tempDest = this.enabled ? this.masterGain : this.ctx.destination;
    const now = this.ctx.currentTime;

    const strike = (offset: number, vol: number) => {
      if (!this.ctx) return;
      const partials = [
        { freq: 2180, amp: 0.24, decay: 1.45 },
        { freq: 4388, amp: 0.12, decay: 0.95 },
        { freq: 6510, amp: 0.06, decay: 0.52 },
        { freq: 2212, amp: 0.14, decay: 1.35 }, // 轻微拍频产生真实铜铃颤音！
      ];
      for (const p of partials) {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(p.freq, now + offset);
        g.gain.setValueAtTime(0.0001, now + offset);
        g.gain.linearRampToValueAtTime(p.amp * vol, now + offset + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, now + offset + p.decay);
        osc.connect(g);
        g.connect(tempDest);
        osc.start(now + offset);
        osc.stop(now + offset + p.decay + 0.05);
      }
    };

    strike(0.0, 0.72);
    strike(0.14, 0.88);
  }

  public update(dt: number, elapsed: number, speed: number, isCoasting: boolean, onBoardwalk: boolean): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;

    // 潮汐波浪周期性低通呼吸
    if (this.oceanFilter && this.oceanGain) {
      const wave = 0.5 + 0.5 * Math.sin(elapsed * 0.55) * Math.cos(elapsed * 0.23);
      this.oceanFilter.frequency.setTargetAtTime(280 + wave * 390, this.ctx.currentTime, 0.15);
      this.oceanGain.gain.setTargetAtTime(0.24 + wave * 0.18, this.ctx.currentTime, 0.15);
    }

    // 溜车滑行时播放精致机械棘轮声
    if (isCoasting && speed > 0.3) {
      this.tickAccumulator += dt * speed * 14.0;
      if (this.tickAccumulator >= 1) {
        this.tickAccumulator -= 1;
        this.playFreehubClick();
      }
    }

    // 驶过木栈道时柔和的木板缝隙哒哒声
    if (onBoardwalk && speed > 0.2) {
      this.plankAccumulator += dt * speed * 4.2;
      if (this.plankAccumulator >= 1) {
        this.plankAccumulator -= 1;
        this.playPlankThump(speed);
      }
    }

    // 偶尔远处一声海鸥鸣叫
    this.gullTimer -= dt;
    if (this.gullTimer <= 0) {
      this.gullTimer = 9 + Math.random() * 11;
      this.playDistantGull();
    }
  }

  private playFreehubClick(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(3400 + Math.random() * 260, now);
    osc.frequency.exponentialRampToValueAtTime(1100, now + 0.012);
    g.gain.setValueAtTime(0.032, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.016);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.02);
  }

  private playPlankThump(speed: number): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(125 + Math.random() * 35, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.045);
    g.gain.setValueAtTime(Math.min(0.06, 0.025 * speed), now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  private playDistantGull(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    filter.type = 'bandpass';
    filter.frequency.value = 1850;
    filter.Q.value = 3.5;

    osc.frequency.setValueAtTime(1500, now);
    osc.frequency.linearRampToValueAtTime(2150, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(1280, now + 0.52);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.035, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.56);

    osc.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.6);
  }
}
