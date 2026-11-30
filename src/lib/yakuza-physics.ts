// Yakuza Beast Mode — Custom Physics Engine
// Pure vanilla JS, no dependencies. Manages gravity, bounce, drag, shatter, regenerate.

export interface PhysicsBody {
  id: string;
  el: HTMLElement;
  homeX: number;
  homeY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  vRotation: number;
  width: number;
  height: number;
  mass: number;
  isShattered: boolean;
  fragments: HTMLElement[];
  resting: boolean;
  isSleeping: boolean; // stay at home until dragged
}

let engine: PhysicsEngine | null = null;

export function createPhysicsEngine(): PhysicsEngine {
  if (engine) return engine;
  engine = new PhysicsEngine();
  return engine;
}

export function destroyPhysicsEngine() {
  if (engine) {
    engine.deactivate();
    engine = null;
  }
}

export function getPhysicsEngine(): PhysicsEngine | null {
  return engine;
}

const GRAVITY = 1200; // px/s²
const BOUNCE = 0.45;
const FRICTION = 0.98;
const DRAG_FLING = 0.85;
const FLOOR_OFFSET = 0;
const DT_CAP = 50; // ms
// When velocity drops below this, body is considered at rest and goes to sleep
const REST_THRESHOLD = 15;
// After resting for this long, lock to home (sleep)
const SLEEP_DELAY = 600; // ms

export class PhysicsEngine {
  private bodies: PhysicsBody[] = [];
  private active = false;
  private rafId: number | null = null;
  private lastTime = 0;
  private dragged: PhysicsBody | null = null;
  private dragOffset = { x: 0, y: 0 };
  private prevDragPos = { x: 0, y: 0 };
  private shakeTimeout: ReturnType<typeof setTimeout> | null = null;
  // Timeout per body to transition from "settling" → "sleeping"
  private sleepTimers: Map<string, ReturnType<typeof setTimeout>> = new Map();
  private selectables: string[] = [
    '[data-physics="true"]',
    '.yakuza-physics-body',
    '.card',
    '.skill-item',
  ];
  // Track original user-select values to restore on deactivate
  private originalUserSelect: Map<string, string> = new Map();

  activate() {
    if (this.active) return;
    this.active = true;
    this.lastTime = performance.now();
    // Scroll to top so getBoundingClientRect() captures elements at viewport (0,0)
    window.scrollTo(0, 0);
    this.loadBodies();
    this.bindEvents();
    this.applySelectionBlock();
    this.loop();
    document.body.classList.add('beast');
  }

  deactivate() {
    this.active = false;
    // Clear all sleep timers
    for (const t of this.sleepTimers.values()) clearTimeout(t);
    this.sleepTimers.clear();
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.unbindEvents();
    this.removeSelectionBlock();
    this.restoreBodies();
    document.body.classList.remove('beast');
  }

  // Block text selection across the whole document during beast mode
  private applySelectionBlock() {
    const styleId = 'yakuza-beast-selection-block';
    if (document.getElementById(styleId)) return;
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = `
      body.beast * {
        -webkit-user-select: none !important;
        -moz-user-select: none !important;
        -ms-user-select: none !important;
        user-select: none !important;
      }
      body.beast input,
      body.beast textarea,
      body.beast [contenteditable="true"] {
        -webkit-user-select: text !important;
        -moz-user-select: text !important;
        -ms-user-select: text !important;
        user-select: text !important;
      }
    `;
    document.head.appendChild(style);

    // Block copy / cut / select events at the document level
    const blockCopy = (e: Event) => e.preventDefault();
    document.addEventListener('copy', blockCopy, true);
    document.addEventListener('cut', blockCopy, true);
    document.addEventListener('selectstart', blockCopy, true);
    (document as any)._yakuzaBlockCopy = blockCopy;
  }

  private removeSelectionBlock() {
    const el = document.getElementById('yakuza-beast-selection-block');
    el?.remove();
    const blockCopy = (document as any)._yakuzaBlockCopy;
    if (blockCopy) {
      document.removeEventListener('copy', blockCopy, true);
      document.removeEventListener('cut', blockCopy, true);
      document.removeEventListener('selectstart', blockCopy, true);
      delete (document as any)._yakuzaBlockCopy;
    }
  }

  private loadBodies() {
    const bodies: PhysicsBody[] = [];
    const selectables = this.selectables.flatMap((sel) =>
      Array.from(document.querySelectorAll(sel))
    );

    for (const el of selectables) {
      const elh = el instanceof HTMLElement ? el : null;
      if (!elh || elh === document.body || elh === document.documentElement) continue;
      const rect = elh.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;

      const id = `body-${bodies.length}`;
      const homeX = rect.left;
      const homeY = rect.top;

      elh.style.position = 'fixed';
      elh.style.left = `${homeX}px`;
      elh.style.top = `${homeY}px`;
      elh.style.width = `${rect.width}px`;
      elh.style.height = `${rect.height}px`;
      elh.style.margin = '0';
      elh.style.zIndex = '100';
      elh.dataset.physicsId = id;

      bodies.push({
        id,
        el: elh,
        homeX,
        homeY,
        x: homeX,
        y: homeY,
        vx: 0,
        vy: 0,
        rotation: 0,
        vRotation: 0,
        width: rect.width,
        height: rect.height,
        mass: 1,
        isShattered: false,
        fragments: [],
        resting: false,
        isSleeping: true, // start sleeping — won't fall until dragged
      });
    }

    this.bodies = bodies;
  }

  private restoreBodies() {
    for (const body of this.bodies) {
      const elh = body.el instanceof HTMLElement ? body.el : null;
      if (!elh) continue;
      elh.style.position = '';
      elh.style.left = '';
      elh.style.top = '';
      elh.style.width = '';
      elh.style.height = '';
      elh.style.margin = '';
      elh.style.zIndex = '';
      elh.style.transform = '';
      delete elh.dataset.physicsId;

      // Remove fragments
      for (const frag of body.fragments) {
        frag.remove();
      }
      body.fragments = [];
      body.isSleeping = true;
      body.resting = false;
    }
    this.bodies = [];
  }

  private bindEvents() {
    document.addEventListener('mousedown', this.onMouseDown);
    document.addEventListener('mousemove', this.onMouseMove);
    document.addEventListener('mouseup', this.onMouseUp);
    document.addEventListener('touchstart', this.onTouchStart, { passive: false });
    document.addEventListener('touchmove', this.onTouchMove, { passive: false });
    document.addEventListener('touchend', this.onTouchEnd);
  }

  private unbindEvents() {
    document.removeEventListener('mousedown', this.onMouseDown);
    document.removeEventListener('mousemove', this.onMouseMove);
    document.removeEventListener('mouseup', this.onMouseUp);
    document.removeEventListener('touchstart', this.onTouchStart);
    document.removeEventListener('touchmove', this.onTouchMove);
    document.removeEventListener('touchend', this.onTouchEnd);
  }

  private onMouseDown = (e: MouseEvent) => {
    if (!this.active) return;
    const body = this.findBodyAt(e.clientX, e.clientY);
    if (body) {
      e.preventDefault();
      e.stopPropagation();
      this.dragged = body;
      // Wake sleeping bodies on grab
      body.isSleeping = false;
      this.dragOffset.x = e.clientX - body.x;
      this.dragOffset.y = e.clientY - body.y;
      this.prevDragPos = { x: e.clientX, y: e.clientY };
      body.resting = false;
      body.vx = 0;
      body.vy = 0;
      body.vRotation = 0;
      // Cancel any pending sleep timer
      const timer = this.sleepTimers.get(body.id);
      if (timer) { clearTimeout(timer); this.sleepTimers.delete(body.id); }
    }
  };

  private onMouseMove = (e: MouseEvent) => {
    if (!this.active || !this.dragged) return;
    this.dragged.x = e.clientX - this.dragOffset.x;
    this.dragged.y = e.clientY - this.dragOffset.y;
  };

  private onMouseUp = () => {
    if (!this.active || !this.dragged) return;
    const vx = (this.prevDragPos.x - (this.dragged.x + this.dragOffset.x)) * DRAG_FLING;
    const vy = (this.prevDragPos.y - (this.dragged.y + this.dragOffset.y)) * DRAG_FLING;
    this.dragged.vx = vx;
    this.dragged.vy = vy;
    this.dragged.vRotation = vx * 0.5;
    this.dragged.resting = false;
    this.dragged = null;
  };

  private onTouchStart = (e: TouchEvent) => {
    if (!this.active) return;
    const touch = e.touches[0];
    const body = this.findBodyAt(touch.clientX, touch.clientY);
    if (body) {
      e.preventDefault();
      this.dragged = body;
      body.isSleeping = false;
      this.dragOffset.x = touch.clientX - body.x;
      this.dragOffset.y = touch.clientY - body.y;
      this.prevDragPos = { x: touch.clientX, y: touch.clientY };
      body.resting = false;
      // Cancel pending sleep
      const timer = this.sleepTimers.get(body.id);
      if (timer) { clearTimeout(timer); this.sleepTimers.delete(body.id); }
    }
  };

  private onTouchMove = (e: TouchEvent) => {
    if (!this.active || !this.dragged) return;
    const touch = e.touches[0];
    this.dragged.x = touch.clientX - this.dragOffset.x;
    this.dragged.y = touch.clientY - this.dragOffset.y;
    e.preventDefault();
  };

  private onTouchEnd = () => {
    if (!this.active || !this.dragged) return;
    this.dragged.vx = 0;
    this.dragged.vy = 0;
    this.dragged = null;
  };

  private findBodyAt(px: number, py: number): PhysicsBody | null {
    for (let i = this.bodies.length - 1; i >= 0; i--) {
      const b = this.bodies[i];
      if (b.isShattered) continue;
      if (
        px >= b.x && px <= b.x + b.width &&
        py >= b.y && py <= b.y + b.height
      ) {
        return b;
      }
    }
    return null;
  }

  private loop = () => {
    if (!this.active) return;
    const now = performance.now();
    let dt = (now - this.lastTime) / 1000;
    this.lastTime = now;
    dt = Math.min(dt, DT_CAP / 1000);

    for (const body of this.bodies) {
      if (body.isShattered) continue;
      // Sleeping bodies get pointer-events:none so they don't block HUD clicks.
      // Awake/dragged bodies get pointer-events:auto to be draggable.
      body.el.style.pointerEvents = body.isSleeping ? 'none' : 'auto';
      if (body === this.dragged) {
        // While dragging, keep transform synced to mouse
        body.el.style.transform = `translate(${body.x - body.homeX}px, ${body.y - body.homeY}px) rotate(${body.rotation}deg)`;
        continue;
      }
      if (body.isSleeping) {
        // Stay exactly at home, no physics
        body.el.style.transform = 'translate(0,0) rotate(0deg)';
        continue;
      }

      // Gravity
      body.vy += GRAVITY * dt;

      // Apply velocity
      body.x += body.vx * dt * 60;
      body.y += body.vy * dt * 60;
      body.rotation += body.vRotation * dt * 60;

      // Friction
      body.vx *= FRICTION;
      body.vRotation *= 0.95;

      // Floor / wall collisions
      const floorY = window.innerHeight - body.height - FLOOR_OFFSET;
      const ceilY = 0;
      const wallRight = window.innerWidth - body.width;
      const wallLeft = 0;

      if (body.y >= floorY) {
        body.y = floorY;
        const impactVel = Math.abs(body.vy);
        body.vy *= -BOUNCE;
        body.vx *= FRICTION;
        body.vRotation *= 0.8;
        if (impactVel > 300 && !body.resting) {
          this.shatter(body, impactVel);
          this.triggerShake(impactVel > 500 ? 12 : 6);
        }
        // Check if body has settled enough to sleep
        if (Math.abs(body.vy) < REST_THRESHOLD && Math.abs(body.vx) < REST_THRESHOLD && Math.abs(body.vRotation) < 1) {
          body.vy = 0;
          body.vx = 0;
          body.vRotation = 0;
          body.resting = true;
          // Schedule sleep so it doesn't instantly lock (gives a brief settling window)
          const existing = this.sleepTimers.get(body.id);
          if (existing) clearTimeout(existing);
          const timer = setTimeout(() => {
            if (body.resting && !this.dragged) {
              body.isSleeping = true;
              body.el.style.transform = 'translate(0,0) rotate(0deg)';
            }
            this.sleepTimers.delete(body.id);
          }, SLEEP_DELAY);
          this.sleepTimers.set(body.id, timer);
        }
      }
      if (body.y <= ceilY) {
        body.y = ceilY;
        body.vy *= -BOUNCE;
      }
      if (body.x >= wallRight) {
        body.x = wallRight;
        body.vx *= -BOUNCE;
      }
      if (body.x <= wallLeft) {
        body.x = wallLeft;
        body.vx *= -BOUNCE;
      }

      // Apply transform
      body.el.style.transform = `translate(${body.x - body.homeX}px, ${body.y - body.homeY}px) rotate(${body.rotation}deg)`;
    }

    this.rafId = requestAnimationFrame(this.loop);
  };

  private shatter(body: PhysicsBody, impactVel: number) {
    body.isShattered = true;
    // Cancel any pending sleep
    const timer = this.sleepTimers.get(body.id);
    if (timer) { clearTimeout(timer); this.sleepTimers.delete(body.id); }
    const fragCount = 6 + Math.floor(Math.random() * 7); // 6–12
    const color = body.el.style.backgroundColor || '#ff0000';

    for (let i = 0; i < fragCount; i++) {
      const frag = document.createElement('div');
      const w = body.width * (0.15 + Math.random() * 0.3);
      const h = body.height * (0.15 + Math.random() * 0.3);
      frag.style.position = 'fixed';
      frag.style.left = `${body.x + Math.random() * body.width}px`;
      frag.style.top = `${body.y + Math.random() * body.height}px`;
      frag.style.width = `${w}px`;
      frag.style.height = `${h}px`;
      frag.style.background = color || 'rgba(139,0,0,0.8)';
      frag.style.pointerEvents = 'none';
      frag.style.zIndex = '200';
      document.body.appendChild(frag);
      body.fragments.push(frag);

      // Animate fragments away
      const fx = (Math.random() - 0.5) * 200;
      const fy = -Math.random() * 300 - 100;
      frag.animate([
        { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
        { transform: `translate(${fx}px, ${fy}px) rotate(${Math.random() * 360}deg)`, opacity: 0 },
      ], {
        duration: 800 + Math.random() * 600,
        easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        fill: 'forwards',
      }).onfinish = () => frag.remove();
    }

    // Hide original
    body.el.style.opacity = '0';
    body.el.style.pointerEvents = 'none';

    // Regenerate after 1.5–3s
    const regenDelay = 1500 + Math.random() * 1500;
    setTimeout(() => this.regenerate(body), regenDelay);
  }

  private regenerate(body: PhysicsBody) {
    // Remove any fragments still lingering
    for (const frag of body.fragments) {
      frag.remove();
    }
    body.fragments = [];

    // Show original back at home
    body.el.style.opacity = '';
    body.el.style.pointerEvents = '';
    body.isShattered = false;
    body.isSleeping = false;
    body.resting = false;
    body.x = body.homeX;
    body.y = body.homeY;
    body.vx = 0;
    body.vy = 0;
    body.rotation = 0;
    body.vRotation = 0;
    body.el.style.transform = '';

    // Flash-bright snap-back animation
    body.el.animate([
      { transform: 'translate(0,0) scale(0.3)', opacity: 0, filter: 'blur(8px)' },
      { transform: 'translate(0,0) scale(1.15)', opacity: 1, filter: 'blur(0px)', offset: 0.7 },
      { transform: 'translate(0,0) scale(1)', opacity: 1, filter: 'blur(0px)' },
    ], {
      duration: 400,
      easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      fill: 'forwards',
    }).onfinish = () => {
      // After snap-back, sleep so it stays put
      body.isSleeping = true;
      body.el.style.transform = 'translate(0,0) rotate(0deg)';
    };
  }

  private triggerShake(intensity: number) {
    if (this.shakeTimeout) clearTimeout(this.shakeTimeout);
    const main = document.querySelector('main');
    if (!main) return;

    main.animate([
      { transform: 'translate(0,0)' },
      { transform: `translate(${intensity * 0.3}px, ${intensity * 0.2}px)` },
      { transform: `translate(${-intensity * 0.2}px, ${-intensity * 0.3}px)` },
      { transform: `translate(${intensity * 0.1}px, ${-intensity * 0.1}px)` },
      { transform: 'translate(0,0)' },
    ], {
      duration: 120,
      easing: 'ease-out',
    });

    this.shakeTimeout = setTimeout(() => {
      if (main) main.style.transform = '';
    }, 130);
  }
}
