// src/lib/reveal.js
//
// One knob for how slowly the page's ENTRANCE reveals play.
// 1 = exactly as authored, 1.25 = slower, calmer, and fully visible as you scroll.
// Hovers, taps, springs, the carousel and the drawer are deliberately NOT
// scaled: slowing direct responses to a person's input makes the UI feel laggy.
export const PACE = 1.25;

// Same curve as motionTokens.ease.enter
export const ENTER_EASE = [0.16, 1, 0.3, 1];

// enter(0.8, 0.1) → { duration: 1.0, delay: 0.125, ease: ENTER_EASE }
export const enter = (duration, delay = 0) => ({
  duration: duration * PACE,
  delay: delay * PACE,
  ease: ENTER_EASE,
});

// Stagger helper for lists / cards: enterAt(idx, 0.1) → idx * 0.1 * PACE
export const enterAt = (index, step) => index * step * PACE;

// Standard viewport config for scroll triggers so animations don't fire offscreen
export const SCROLL_VIEWPORT = {
  once: true,
  amount: 0.2,
  margin: '0px 0px -75px 0px',
};
