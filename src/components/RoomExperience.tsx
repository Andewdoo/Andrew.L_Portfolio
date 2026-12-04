"use client";

import { useRouter } from "next/navigation";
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

export default function RoomExperience({ openProjects = false }: { openProjects?: boolean }) {
  const router = useRouter();
  const animateDesk = useSyncExternalStore(subscribeToLayout, isDesktopLayout, initialAnimation);
  const trigger = useRef<HTMLElement>(null);
  const [launch, setLaunch] = useState<{ panel: Panel; monitor: HTMLElement | null } | null>(
    openProjects ? { panel: "projects", monitor: null } : null,
  );
  const [photoIndex, setPhotoIndex] = useState(0);
  const openPanel = useCallback((panel: Panel, element: HTMLElement, monitor: HTMLElement | null = null) => {
    trigger.current = element;
    setPhotoIndex(0);
    setLaunch({ panel, monitor });
  }, []);
  return <>
    <DeskViewport onSelect={openPanel} animate={animateDesk} />
    <PhoneViewport onSelect={openPanel} />
    <PortfolioDialog panel={launch?.panel ?? null} monitor={launch?.monitor ?? null} trigger={trigger}
      photoIndex={photoIndex} setPhotoIndex={setPhotoIndex}
      onNavigate={(panel) => setLaunch((current) => current && { ...current, panel })}
      onClose={() => {
        setLaunch(null);
        if (openProjects) router.replace("/");
        trigger.current?.focus({ preventScroll: true });
      }} />
  </>;
}
