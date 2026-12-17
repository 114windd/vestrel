import type { gsap as Gsap } from "gsap";

const LIME = "#c7f36b";

/** The small set of moves every film is cut from, on one seekable timeline. */
export function direct(gsap: typeof Gsap, root: HTMLElement) {
  const tl = gsap.timeline({ paused: true, defaults: { duration: 0.7, ease: "power3.out" } });
  const q = gsap.utils.selector(root);
  let last = "title";

  return {
    tl,
    /** Cut to a scene with the two slanted planes of the logo. */
    scene(name: string, at: number) {
      const closed = "polygon(0% 0%, 0% 0%, -40% 100%, -40% 100%)";
      const open = "polygon(0% 0%, 140% 0%, 100% 100%, -40% 100%)";
      const sc = q(`.sc-${name}`);
      tl.set(sc, { visibility: "visible" }, at);
      tl.fromTo(sc, { clipPath: closed }, { clipPath: open, duration: 0.8, ease: "power3.inOut" }, at);
      tl.fromTo(q(`.sc-${name} > .sc-in`), { clipPath: closed }, { clipPath: open, duration: 0.8, ease: "power3.inOut" }, at + 0.14);
      tl.set(q(`.sc-${last}`), { visibility: "hidden" }, at + 1);
      tl.set(sc, { backgroundColor: "transparent" }, at + 1);
      last = name;
    },
    /** Slow push in from an angle. */
    camera(name: string, at: number, length: number, angle = -14) {
      const cam = q(`.sc-${name} .cam`);
      tl.fromTo(cam, { rotateY: angle, rotateX: 9, scale: 0.86 }, { rotateY: 0, rotateX: 0, scale: 0.97, duration: 1.8, ease: "expo.out" }, at);
      tl.to(cam, { scale: 1.02, duration: Math.max(length - 1.8, 0.1), ease: "none" }, at + 1.8);
    },
    /** Move in on one element; leave out the element to pull back. */
    focus(name: string, at: number, sel?: string, scale = 1.45) {
      const zoom = q(`.sc-${name} .zoom`)[0];
      let x = 0;
      let y = 0;
      if (sel) {
        let el: HTMLElement | null = q(sel)[0];
        x = zoom.offsetWidth / 2 - el.offsetWidth / 2;
        y = zoom.offsetHeight / 2 - el.offsetHeight / 2;
        while (el && el !== zoom) {
          x -= el.offsetLeft;
          y -= el.offsetTop;
          el = el.offsetParent as HTMLElement | null;
        }
      }
      const tall = root.offsetWidth < root.offsetHeight;
      const size = sel ? (tall ? 1.06 : scale) : 1;
      const pull = tall ? 0.3 : 0.85;
      tl.to(zoom, { x: x * size * pull, y: y * size * pull, scale: size, duration: 1, ease: "power3.inOut" }, at);
    },
    words(sel: string, at: number) {
      tl.fromTo(q(`${sel} .wd > i`), { yPercent: 115, rotate: 5 }, { yPercent: 0, rotate: 0, duration: 0.8, stagger: 0.06, ease: "expo.out" }, at);
    },
    wordsOut(sel: string, at: number) {
      tl.to(q(`${sel} .wd > i`), { yPercent: -115, duration: 0.5, stagger: 0.03, ease: "power3.in" }, at);
    },
    rise(sel: string, at: number, stagger = 0.09) {
      tl.fromTo(q(sel), { y: "2.4em", autoAlpha: 0, scale: 0.95 }, { y: 0, autoAlpha: 1, scale: 1, stagger }, at);
    },
    pop(sel: string, at: number, stagger = 0.12) {
      tl.fromTo(q(sel), { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.5, stagger, ease: "back.out(1.7)" }, at);
    },
    tick(sel: string, at: number, stagger = 0.18) {
      tl.to(q(`${sel} .tk`), { backgroundColor: LIME, borderColor: LIME, duration: 0.25, stagger }, at);
      tl.fromTo(q(`${sel} .tk svg`), { scale: 0 }, { scale: 1, duration: 0.45, stagger, ease: "back.out(2.4)" }, at);
    },
    grow(sel: string, at: number, from = 0, to = 1, duration = 0.9, stagger = 0) {
      tl.fromTo(q(sel), { scaleX: from }, { scaleX: to, duration, stagger, ease: "power3.inOut" }, at);
    },
    /** Types text out while the unseen rest still holds its space. */
    type(sel: string, at: number, duration: number) {
      const el = q(sel)[0];
      const full = el.dataset.text ?? "";
      const [shown, rest] = Array.from(el.children);
      const pen = { n: 0 };
      tl.fromTo(pen, { n: 0 }, {
        n: full.length,
        duration,
        ease: "none",
        onUpdate() {
          shown.textContent = full.slice(0, Math.round(pen.n));
          rest.textContent = full.slice(Math.round(pen.n));
        },
      }, at);
    },
    count(sel: string, to: number, at: number, duration = 1.4) {
      const el = q(sel)[0];
      const tally = { n: 0 };
      tl.fromTo(tally, { n: 0 }, { n: to, duration, ease: "power2.out", onUpdate: () => { el.textContent = String(Math.round(tally.n)); } }, at);
    },
    /** The pointer lives inside its target, so it lands in any layout. */
    press(target: string, at: number) {
      tl.fromTo(q(`${target} .ptr`), { x: "11em", y: "8em", autoAlpha: 0 }, { x: 0, y: 0, autoAlpha: 1, duration: 0.8, ease: "power3.inOut" }, at);
      tl.to(q(target), { scale: 0.93, duration: 0.1, yoyo: true, repeat: 1, ease: "power1.inOut" }, at + 0.85);
      tl.to(q(`${target} .ptr`), { autoAlpha: 0, duration: 0.25 }, at + 1.25);
    },
    show(sel: string, at: number) {
      tl.fromTo(q(sel), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, at);
    },
    hide(sel: string, at: number) {
      tl.to(q(sel), { autoAlpha: 0, duration: 0.25 }, at);
    },
    to(sel: string, vars: gsap.TweenVars, at: number) {
      tl.to(q(sel), vars, at);
    },
    from(sel: string, from: gsap.TweenVars, vars: gsap.TweenVars, at: number) {
      tl.fromTo(q(sel), from, vars, at);
    },
    /** Shared closing card: the mark folds shut, then the line lands. */
    end(at: number) {
      this.scene("end", at);
      tl.fromTo(q(".sc-end .mk-a"), { xPercent: -70, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 0.8, ease: "expo.out" }, at + 0.55);
      tl.fromTo(q(".sc-end .mk-b"), { xPercent: 70, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 0.8, ease: "expo.out" }, at + 0.55);
      this.words(".sc-end", at + 0.85);
      this.rise(".sc-end .f-sub", at + 1.4);
      tl.to({}, { duration: 0.1 }, at + 3.7);
    },
  };
}

export type Director = ReturnType<typeof direct>;
