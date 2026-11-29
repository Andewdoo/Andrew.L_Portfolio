"use client";

import { useCallback, useRef, useState, useSyncExternalStore } from "react";
import type { Panel } from "@/data/content";
import DeskViewport from "./DeskViewport";
import PhoneViewport from "./PhoneViewport";
import PortfolioDialog from "./PortfolioDialog";

// Keep this in sync with the scene switch in phone.css.
const phoneQuery = "(orientation: portrait) and (max-width: 600px), (orientation: landscape) and (max-width: 1000px) and (max-height: 500px)";

function subscribeToLayout(onChange: () => void) {
  const media = window.matchMedia(phoneQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function isDesktopLayout() { return !window.matchMedia(phoneQuery).matches; }
function initialAnimation() { return false; }

export default function RoomExperience() {
  const animateDesk = useSyncExternalStore(subscribeToLayout, isDesktopLayout, initialAnimation);
  const trigger = useRef<HTMLElement>(null);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);
  const openPanel = useCallback((name: Panel, element: HTMLElement) => {
    trigger.current = element;
    setPhotoIndex(0);
    setPanel(name);
  }, []);
  return <>
    <DeskViewport onSelect={openPanel} animate={animateDesk} />
    <PhoneViewport onSelect={openPanel} />
    <PortfolioDialog panel={panel} trigger={trigger} photoIndex={photoIndex} setPhotoIndex={setPhotoIndex}
      onClose={() => { setPanel(null); trigger.current?.focus({ preventScroll: true }); }} />
  </>;
}
