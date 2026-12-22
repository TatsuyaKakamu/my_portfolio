// ファーストビューの「絞り」。羽根が開閉するたびに写真を入れ替える。

export interface Shot {
  src: string;
  caption: string;
  /** 写真のどこを中心に見せるか（0〜1） */
  x: number;
  y: number;
  zoom: number;
}

const BLADES = 9;
const OPEN = 1.7;
const HOLD = 4.6;
const CLOSE = 1.1;
const CYCLE = OPEN + HOLD + CLOSE;

const ease = (v: number) => (v < 0.5 ? 4 * v ** 3 : 1 - (-2 * v + 2) ** 3 / 2);

function openingAt(time: number) {
  if (time < OPEN) return ease(time / OPEN);
  if (time < OPEN + HOLD) return 1;
  return 1 - ease(Math.min(1, (time - OPEN - HOLD) / CLOSE));
}

export function startIris(root: HTMLElement) {
  const canvas = root.querySelector<HTMLCanvasElement>("[data-iris-canvas]");
  const button = root.querySelector<HTMLButtonElement>("[data-iris-toggle]");
  const caption = root.querySelector<HTMLElement>("[data-iris-caption]");
  const ctx = canvas?.getContext("2d");
  if (!canvas || !button || !caption || !ctx) return;

  const shots: Shot[] = JSON.parse(root.dataset.irisShots ?? "[]");
  const images: (HTMLImageElement | undefined)[] = [];
  const failed = new Set<number>();
  if (shots.length === 0) return;

  let index = 0;
  let playing = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let onScreen = true;
  let time = playing ? 0 : OPEN;
  let last = 0;
  let request = 0;

  const isReady = (i: number) => Boolean(images[i]?.complete && images[i]?.naturalWidth);

  function load(i: number) {
    if (images[i]) return;
    const image = new Image();
    images[i] = image;
    image.onload = () => {
      if (i === index) draw();
    };
    image.onerror = () => failed.add(i);
    image.src = shots[i].src;
  }

  function nextIndex() {
    for (let step = 1; step < shots.length; step++) {
      const i = (index + step) % shots.length;
      if (!failed.has(i)) return i;
    }
    return index;
  }

  function show(i: number) {
    index = i;
    time = 0;
    caption!.textContent = shots[i].caption;
    load(i);
    load(nextIndex());
  }

  function draw() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = Math.round(canvas.clientWidth * dpr);
    if (size === 0) return;
    if (canvas.width !== size) canvas.width = canvas.height = size;
    const radius = size / 2;
    const open = openingAt(time);

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, size, size);
    // 写真が届くまでは描かず、下に敷いた画像を見せる
    if (!isReady(index)) return;

    ctx.save();
    ctx.translate(radius, radius);
    ctx.beginPath();
    ctx.arc(0, 0, radius - 1, 0, Math.PI * 2);
    ctx.clip();

    const image = images[index]!;
    const shot = shots[index];
    const drift = 1.02 + 0.06 * Math.min(1, time / CYCLE);
    const scale = Math.max(size / image.naturalWidth, size / image.naturalHeight) * shot.zoom * drift;
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    ctx.drawImage(image, -radius - (width - size) * shot.x, -radius - (height - size) * shot.y, width, height);

    // 開口は正多角形で、開きながら回る。羽根は各辺を外へ延ばした三角形
    const inner = radius * (0.012 + 1.09 * open);
    const turn = -1.15 * open;
    const corner = (i: number) => {
      const angle = turn + (i / BLADES) * Math.PI * 2;
      return [Math.cos(angle) * inner, Math.sin(angle) * inner];
    };
    const extend = (from: number[], to: number[]) => {
      const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
      const reach = (radius * 3) / length;
      return [from[0] + (to[0] - from[0]) * reach, from[1] + (to[1] - from[1]) * reach];
    };
    for (let i = 0; i < BLADES; i++) {
      const [a, b, c] = [corner(i), corner(i + 1), corner(i + 2)];
      const edge = extend(a, b);
      const nextEdge = extend(b, c);
      const tone = 30 + 16 * Math.cos(turn + (i / BLADES) * Math.PI * 2 + 2.2);
      const color = `rgb(${tone} ${tone + 2} ${tone + 5})`;

      ctx.beginPath();
      ctx.moveTo(b[0], b[1]);
      ctx.lineTo(edge[0], edge[1]);
      ctx.lineTo(nextEdge[0], nextEdge[1]);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = dpr;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(b[0], b[1]);
      ctx.lineTo(edge[0], edge[1]);
      ctx.strokeStyle = "rgb(255 255 255 / 28%)";
      ctx.lineWidth = 1.2 * dpr;
      ctx.stroke();
    }
    ctx.restore();
  }

  function frame(now: number) {
    const delta = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    const next = nextIndex();
    if (failed.has(index)) {
      if (next === index) {
        // どの写真も読めないときは、下に敷いた画像のままにする
        playing = false;
        button!.hidden = true;
        return;
      }
      show(next);
    }
    // 今の写真が届くまでは進めない
    if (isReady(index)) time += delta;
    if (time > OPEN + HOLD && !isReady(next)) {
      // 次の写真が届くまで、開いたまま待つ
      load(next);
      time = OPEN + HOLD;
    }
    if (time >= CYCLE) show(next);
    draw();
    request = requestAnimationFrame(frame);
  }

  function update() {
    button!.textContent = playing ? "動きを止める" : "動きを再生";
    cancelAnimationFrame(request);
    last = 0;
    if (playing && onScreen) {
      load(nextIndex());
      request = requestAnimationFrame(frame);
    } else {
      draw();
    }
  }

  button.addEventListener("click", () => {
    playing = !playing;
    // 止めるときは、写真が見えるように開いた状態にする
    if (!playing) time = OPEN;
    update();
  });
  new ResizeObserver(() => draw()).observe(canvas);
  new IntersectionObserver((entries) => {
    const entry = entries[entries.length - 1];
    if (entry.isIntersecting === onScreen) return;
    onScreen = entry.isIntersecting;
    update();
  }).observe(canvas);

  button.hidden = false;
  load(0);
  update();
}
