type Point = [number, number, number];

const keyboardLeft: Point = [-0.29, 1.38, 1.13];
const keyboardRight: Point = [0.39, 1.38, 1.14];
const restingLeft: Point = [-0.88, 1.30, 0.96];
export const mouseHome = { x: 1.07, z: 1.26 };
const mouseRight: Point = [mouseHome.x, 1.42, mouseHome.z];

function reach(start: Point, end: Point, progress: number): Point {
  const eased = progress * progress * (3 - 2 * progress);
  return [
    start[0] + (end[0] - start[0]) * eased,
    start[1] + (end[1] - start[1]) * eased + Math.sin(progress * Math.PI) * 0.14,
    start[2] + (end[2] - start[2]) * eased,
  ];
}

export function deskPose(elapsed: number) {
  const phase = elapsed % 9.2;
  const breath = Math.sin(elapsed * 1.85) * 0.029;
  const blinkPhase = elapsed % 5.3;
  const blink = blinkPhase < 4.77 || blinkPhase > 4.97
    ? 1
    : 1 - Math.sin(Math.PI * (blinkPhase - 4.77) / 0.20) * 0.94;
  let left: Point;
  let right: Point;
  let mouseX = 0;
  let mouseZ = 0;

  if (phase < 4.1) {
    const activity = Math.min(1, phase * 7, (4.1 - phase) * 7);
    left = [...keyboardLeft];
    right = [...keyboardRight];
    left[1] += Math.max(0, Math.sin(phase * 16)) * 0.052 * activity;
    right[1] += Math.max(0, Math.sin(phase * 16 + Math.PI)) * 0.052 * activity;
    left[2] += Math.sin(phase * 7) * 0.07 * activity;
    right[2] += Math.sin(phase * 7 + Math.PI) * 0.07 * activity;
  } else if (phase < 4.85) {
    const progress = (phase - 4.1) / 0.75;
    left = reach(keyboardLeft, restingLeft, progress);
    right = reach(keyboardRight, mouseRight, progress);
  } else if (phase < 8.2) {
    const mouseTime = phase - 4.85;
    const activity = Math.sin(Math.PI * mouseTime / (8.2 - 4.85));
    mouseX = Math.sin(mouseTime * 4.2) * 0.12 * activity;
    mouseZ = Math.sin(mouseTime * 3.1) * 0.078 * activity;
    left = restingLeft;
    right = [mouseRight[0] + mouseX, mouseRight[1], mouseRight[2] + mouseZ];
  } else {
    const progress = (phase - 8.2) / 1.0;
    left = reach(restingLeft, keyboardLeft, progress);
    right = reach(mouseRight, keyboardRight, progress);
  }

  return { breath, blink, left, right, mouseX, mouseZ };
}
