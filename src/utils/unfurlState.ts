// Tracks whether the user has flipped open the central chip in this SPA session.
// Fresh page loads start sealed (hand + chip only); returning from sub-nodes
// restores the unfurled interface cleanly.
let canvasUnfurled = false;

export function isCanvasUnfurled(): boolean {
  return canvasUnfurled;
}

export function markCanvasUnfurled(): void {
  canvasUnfurled = true;
}
