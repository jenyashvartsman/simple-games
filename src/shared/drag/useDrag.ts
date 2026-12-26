import { useCallback, useRef, useState, type ComponentRef } from 'react';
import { Platform, type GestureResponderEvent, type View } from 'react-native';

import type { ScreenPoint } from './findClosest';
import { findCenter } from './findCenter';

/** A finger that moves less than this, in px, taps. */
const tapDistance = 10;

/** The finger, pen or mouse that drags. Others are ignored. */
type DraggingTouch<Item> = {
  id: string;
  start: ScreenPoint;
  /** What was touched, or null if it cannot be dragged. */
  grabbed: { item: Item; center: ScreenPoint } | null;
  drag: Drag<Item, unknown> | null;
};

export type Drag<Item, Target> = {
  item: Item;
  /** How far the finger has moved. */
  by: ScreenPoint;
  /** Where the middle of the item is now, on the screen. */
  center: ScreenPoint;
  /** The same place, measured from the corner of the area with `dragArea`. */
  centerInArea: ScreenPoint;
  /** Where the item would go if the finger let go now. */
  target: Target | null;
};

type DragOptions<Item, Target> = {
  /** False stops a drag too, and nothing is dropped. */
  canDrag: boolean;
  findTarget: (drag: Omit<Drag<Item, Target>, 'target'>) => Target | null;
  onStart?: () => void;
  onDrop: (item: Item, target: Target | null) => void;
  /** Says when a finger rests on an item, so that the screen does not scroll. Phones only. */
  onHold?: (isHeld: boolean) => void;
};

/**
 * Dragging that works next to tapping. Each item is a button as usual, and calls `grab` from
 * `onStartShouldSetResponderCapture`. Once the finger has moved too far for a tap, the area
 * around the items takes the touch over from the button.
 */
export function useDrag<Item, Target>(options: DragOptions<Item, Target>) {
  const { canDrag, findTarget, onStart, onDrop, onHold } = options;
  const [drag, setDrag] = useState<Drag<Item, Target> | null>(null);
  const touch = useRef<DraggingTouch<Item> | null>(null);
  const areaCorner = useRef<ScreenPoint>({ x: 0, y: 0 });
  const latestDrag = useRef<Drag<Item, Target> | null>(null);

  const showDrag = (newDrag: Drag<Item, Target> | null) => {
    latestDrag.current = newDrag;
    setDrag(newDrag);
  };

  /** Runs before `grab`, because the area is around the items. */
  const startTouch = (event: GestureResponderEvent) => {
    const { identifier, pageX, pageY, touches } = event.nativeEvent;
    const isStillDown = touches.some(
      (other) => other.identifier !== identifier && String(other.identifier) === touch.current?.id,
    );
    if (isStillDown) return false;

    showDrag(null);
    touch.current = {
      id: String(identifier),
      start: { x: pageX, y: pageY },
      grabbed: null,
      drag: null,
    };
    const { left, top } = (
      event.currentTarget as unknown as ComponentRef<typeof View>
    ).getBoundingClientRect();
    areaCorner.current = { x: left, y: top };
    return false;
  };

  const grab = useCallback(
    (item: Item, event: GestureResponderEvent) => {
      const current = touch.current;
      if (current && !current.grabbed && current.id === String(event.nativeEvent.identifier)) {
        const button = event.currentTarget as unknown as ComponentRef<typeof View>;
        current.grabbed = { item, center: findCenter(button) };
        if (Platform.OS === 'web') keepTouchFromBrowser();
        else onHold?.(true);
      }
      // The button still gets the touch, for a tap.
      return false;
    },
    [onHold],
  );

  const findFinger = ({ nativeEvent }: GestureResponderEvent) =>
    nativeEvent.touches.find(({ identifier }) => String(identifier) === touch.current?.id);

  const isDragging = (event: GestureResponderEvent) => {
    const current = touch.current;
    const finger = findFinger(event);
    if (!canDrag || !current?.grabbed || !finger) return false;
    return Math.hypot(finger.pageX - current.start.x, finger.pageY - current.start.y) > tapDistance;
  };

  const moveItem = (event: GestureResponderEvent) => {
    const current = touch.current;
    const finger = findFinger(event);
    if (!current?.grabbed || !finger) return;
    if (!canDrag) {
      cancel();
      return;
    }
    const { item, center: startCenter } = current.grabbed;
    const by = { x: finger.pageX - current.start.x, y: finger.pageY - current.start.y };
    const center = { x: startCenter.x + by.x, y: startCenter.y + by.y };
    const centerInArea = {
      x: center.x - areaCorner.current.x,
      y: center.y - areaCorner.current.y,
    };
    const moved = { item, by, center, centerInArea };
    showDrag({ ...moved, target: findTarget(moved) });
  };

  const cancel = () => {
    touch.current = null;
    showDrag(null);
    onHold?.(false);
  };

  const drop = () => {
    const dropped = latestDrag.current;
    cancel();
    if (!dropped) return;
    ignoreClickAfterDrag();
    if (canDrag) onDrop(dropped.item, dropped.target);
  };

  /** For a tap, which the area does not take over. */
  const releaseHold = ({ nativeEvent }: GestureResponderEvent) => {
    if (nativeEvent.touches.length === 0) onHold?.(false);
  };

  return {
    /** Null while nothing is dragged. */
    drag: canDrag ? drag : null,
    grab,
    /** For the View around everything that can be dragged. */
    dragArea: {
      onStartShouldSetResponderCapture: startTouch,
      onMoveShouldSetResponderCapture: isDragging,
      onResponderGrant: (event: GestureResponderEvent) => {
        onStart?.();
        moveItem(event);
      },
      onResponderMove: moveItem,
      // The finger is lifted while another still touches the screen. The last finger is left to
      // `onResponderRelease`, because an interrupted touch comes here too.
      onResponderEnd: ({ nativeEvent }: GestureResponderEvent) => {
        const { identifier, touches } = nativeEvent;
        if (touches.length > 0 && String(identifier) === touch.current?.id) drop();
      },
      onResponderRelease: drop,
      onResponderTerminate: cancel,
      // Scrolling must not take over a drag.
      onResponderTerminationRequest: () => false,
      onTouchEnd: releaseHold,
      onTouchCancel: releaseHold,
    },
  };
}

/**
 * Browsers would also use the touch to scroll. Even with `touch-action: none`, Chrome ignores the
 * next tap after a quick flick, unless the page handles every move of the touch.
 */
function keepTouchFromBrowser() {
  const touching = new AbortController();
  const options = { capture: true, signal: touching.signal };
  const endTouch = ({ touches }: TouchEvent) => {
    if (touches.length === 0) touching.abort();
  };
  window.addEventListener('touchmove', (event) => event.preventDefault(), {
    ...options,
    passive: false,
  });
  window.addEventListener('touchend', endTouch, options);
  window.addEventListener('touchcancel', endTouch, options);
}

/** How long after a drag a browser can still send its click, in ms. */
const lateClickTime = 300;

/** Browsers send a click when a drag ends near its start. A new touch or key counts again. */
function ignoreClickAfterDrag() {
  if (Platform.OS !== 'web') return;
  const ignoring = new AbortController();
  const options = { capture: true, signal: ignoring.signal };
  const stopIgnoring = () => ignoring.abort();
  window.addEventListener('click', (event) => event.stopPropagation(), options);
  window.addEventListener('pointerdown', stopIgnoring, options);
  window.addEventListener('keydown', stopIgnoring, options);
  setTimeout(stopIgnoring, lateClickTime);
}
