export const clampPitch = (pitch: number) => Math.max(-1.4, Math.min(1.4, pitch));

const dragSpeed = 0.01;
const keyboardTurns: Record<string, [number, number]> = {
  ArrowLeft: [-0.1, 0],
  ArrowRight: [0.1, 0],
  ArrowUp: [0, -0.1],
  ArrowDown: [0, 0.1],
};

export function bindOrbit(
  surface: Pick<HTMLElement, 'addEventListener' | 'setPointerCapture' | 'hasPointerCapture' | 'releasePointerCapture'>,
  turn: (yawDelta: number, pitchDelta: number) => void,
  canTurn = () => true,
) {
  let drag: { id: number; x: number; y: number } | undefined;

  const stopDragging = () => {
    if (!drag) return;
    const { id } = drag;
    drag = undefined;
    if (surface.hasPointerCapture(id)) surface.releasePointerCapture(id);
  };

  surface.addEventListener('pointerdown', (event) => {
    if (event.button !== 0 || drag || !canTurn()) return;
    event.preventDefault();
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    surface.setPointerCapture(event.pointerId);
  });
  surface.addEventListener('pointermove', (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const yawDelta = (event.clientX - drag.x) * dragSpeed;
    const pitchDelta = (event.clientY - drag.y) * dragSpeed;
    drag.x = event.clientX;
    drag.y = event.clientY;
    turn(yawDelta, pitchDelta);
  });
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) {
    surface.addEventListener(name, (event) => {
      if (event.pointerId === drag?.id) stopDragging();
    });
  }
  surface.addEventListener('keydown', (event) => {
    const delta = keyboardTurns[event.key];
    if (!delta || !canTurn()) return;
    event.preventDefault();
    turn(...delta);
  });

  return stopDragging;
}
