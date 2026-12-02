"use client";

import Image from "next/image";
import { Camera, ChevronLeft, ChevronRight, Download, FileText, X } from "lucide-react";
import { useLayoutEffect, useRef, type CSSProperties, type RefObject } from "react";

import { owner, panelTitles, photos, type Panel } from "@/data/content";
import { isScreenPanel, type ScreenPanel } from "./PortfolioHome";
import PortfolioScreen from "./PortfolioScreen";

const lensSides = Array.from({ length: 24 }, (_, index) => index);
const pageMotionQuery = "(min-width: 761px) and (prefers-reduced-motion: no-preference)";

type Props = {
  panel: Panel | null;
  monitor: HTMLElement | null;
  trigger: RefObject<HTMLElement | null>;
  photoIndex: number;
  setPhotoIndex: (index: number) => void;
  onNavigate: (panel: Panel) => void;
  onClose: () => void;
};

function positionMonitorTransition(dialog: HTMLDialogElement, monitor: HTMLElement) {
  const { left, top, width, height } = monitor.getBoundingClientRect();
  dialog.style.setProperty("--entry-x", `${left}px`);
  dialog.style.setProperty("--entry-y", `${top}px`);
  dialog.style.setProperty("--entry-scale-x", String(width / dialog.offsetWidth));
  dialog.style.setProperty("--entry-scale-y", String(height / dialog.offsetHeight));
}

export default function PortfolioDialog({ panel, monitor, trigger, photoIndex, setPhotoIndex, onNavigate, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const cameraRef = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const pageMotion = useRef<Animation | null>(null);
  const enteringPage = useRef<ScreenPanel | null>(null);
  const photo = photos[photoIndex];
  const fullscreen = panel === "camera" || panel === "resume" || panel === "photos";
  const screenPanel = isScreenPanel(panel) ? panel : null;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!panel || !dialog) return;
    if (dialog.open) {
      if (screenPanel) {
        dialog.scrollTop = 0;
        dialog.querySelector<HTMLElement>("#panel-title")?.focus({ preventScroll: true });
        if (enteringPage.current === screenPanel) {
          enteringPage.current = null;
          pageMotion.current?.cancel();
          pageMotion.current = dialog.querySelector(".portfolio-page")?.animate([
            { opacity: 0, translate: "18px" },
            { opacity: 1, translate: "none" },
          ], { duration: 260, easing: "cubic-bezier(.2,.75,.25,1)" }) ?? null;
        }
      }
      return;
    }

    closing.current = false;
    const bounds = fullscreen ? trigger.current?.getBoundingClientRect() : undefined;
    if (panel === "resume" && bounds && !monitor) {
      const x = Math.max(0, bounds.left);
      const y = Math.max(0, bounds.top);
      dialog.style.setProperty("--entry-x", `${x}px`);
      dialog.style.setProperty("--entry-y", `${y}px`);
      dialog.style.setProperty("--entry-width", `${Math.max(0, Math.min(innerWidth, bounds.right) - x)}px`);
      dialog.style.setProperty("--entry-height", `${Math.max(0, Math.min(innerHeight, bounds.bottom) - y)}px`);
    }

    dialog.showModal();
    if (monitor) positionMonitorTransition(dialog, monitor);
    if (fullscreen || monitor || screenPanel) dialog.scrollTop = 0;

    const camera = cameraRef.current;
    const stage = camera?.parentElement;
    if (camera && stage && bounds) {
      const { left, top } = stage.getBoundingClientRect();
      const width = camera.offsetWidth;
      const height = camera.offsetHeight;
      // Use the camera's layout position before any perspective or rotation is applied.
      camera.style.setProperty("--camera-entry-x", `${bounds.left + bounds.width / 2 - left - camera.offsetLeft - width / 2}px`);
      camera.style.setProperty("--camera-entry-y", `${bounds.top + bounds.height / 2 - top - camera.offsetTop - height / 2}px`);
      camera.style.setProperty("--camera-entry-scale-x", String(bounds.width / width));
      camera.style.setProperty("--camera-entry-scale-y", String(bounds.height / height));
    }

    const initialFocus = screenPanel ? dialog.querySelector<HTMLElement>("#panel-title") : closeRef.current;
    initialFocus?.focus({ preventScroll: true });
  }, [fullscreen, monitor, panel, screenPanel, trigger]);

  function cancelPageMotion() {
    enteringPage.current = null;
    pageMotion.current?.cancel();
    pageMotion.current = null;
  }

  async function closePanel() {
    const dialog = dialogRef.current;
    if (!dialog?.open || closing.current) return;

    closing.current = true;
    cancelPageMotion();
    if (monitor && monitor.offsetWidth) positionMonitorTransition(dialog, monitor);
    // Keep the dialog mounted and modal while its opening animations run backwards.
    const animations = dialog.getAnimations({ subtree: true }).filter(animation => animation.currentTime);
    if (animations.length) {
      for (const animation of animations) animation.reverse();
      await Promise.allSettled(animations.map(animation => animation.finished));
    }
    dialog.close();
    onClose();
  }

  async function navigateScreen(destination: ScreenPanel) {
    if (closing.current) return;
    if (destination === "home" && monitor) {
      void closePanel();
      return;
    }

    cancelPageMotion();
    if (destination === screenPanel) return;

    const page = dialogRef.current?.querySelector(".portfolio-page");
    if (monitor && page && window.matchMedia(pageMotionQuery).matches) {
      const exit = page.animate([
        { opacity: 1, translate: "none" },
        { opacity: 0, translate: "-12px" },
      ], { duration: 95, easing: "ease-in", fill: "forwards" });
      pageMotion.current = exit;
      await exit.finished.catch(() => {});
      if (pageMotion.current !== exit) return;
      enteringPage.current = destination;
    }

    onNavigate(destination);
  }

  function stepPhoto(direction: number) {
    setPhotoIndex((photoIndex + direction + photos.length) % photos.length);
  }

  const closeButton = (
    <button ref={closeRef} className="icon-button" type="button" aria-label="Close panel" onClick={closePanel}>
      <X size={21} aria-hidden="true" />
    </button>
  );
  const photoActions = (
    <div className="photo-actions" role="group" aria-label="Photo navigation">
      <button className="icon-button" type="button" aria-label="Previous photo" onClick={() => stepPhoto(-1)}>
        <ChevronLeft size={22} aria-hidden="true" />
      </button>
      <span>{photoIndex + 1} / {photos.length}</span>
      <button className="icon-button" type="button" aria-label="Next photo" onClick={() => stepPhoto(1)}>
        <ChevronRight size={22} aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <dialog
      className={`portfolio-dialog${fullscreen ? ` portfolio-dialog--${panel}` : ""}${monitor ? " portfolio-dialog--monitor" : ""}${screenPanel ? " portfolio-dialog--screen portfolio-theme" : ""}`}
      ref={dialogRef}
      aria-labelledby="panel-title"
      onCancel={(event) => {
        event.preventDefault();
        void closePanel();
      }}
      onKeyDown={(event) => {
        if (panel !== "camera" || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) return;
        event.preventDefault();
        stepPhoto(event.key === "ArrowLeft" ? -1 : 1);
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) void closePanel();
      }}
    >
      {screenPanel ? (
        <PortfolioScreen panel={screenPanel} closeRef={closeRef} onClose={closePanel} onNavigate={navigateScreen} />
      ) : panel === "camera" ? (
        <div className="camera-stage" onClick={(event) => {
          if (event.target === event.currentTarget) void closePanel();
        }}>
          <div className="camera-body" ref={cameraRef}>
            <div className="camera-front" aria-hidden="true" />
            <div className="camera-lens" aria-hidden="true"
              style={{ "--lens-step": `${360 / lensSides.length}deg` } as CSSProperties}>
              {lensSides.map((side) => (
                <span key={side} className="camera-lens-side" style={{ "--lens-side": side } as CSSProperties} />
              ))}
              <div className="camera-lens-glass" />
              <div className="camera-lens-rim" />
            </div>
            <div className="camera-edges" aria-hidden="true">
              <div className="camera-edge camera-edge--top" />
              <div className="camera-edge camera-edge--right" />
              <div className="camera-edge camera-edge--bottom" />
              <div className="camera-edge camera-edge--left" />
              <div className="camera-corner camera-corner--top-left" />
              <div className="camera-corner camera-corner--top-right" />
              <div className="camera-corner camera-corner--bottom-left" />
              <div className="camera-corner camera-corner--bottom-right" />
            </div>
            <div className="camera-back">
              <header className="camera-heading">
                <h2 id="panel-title"><Camera size={20} aria-hidden="true" />{panelTitles.camera}</h2>
                {closeButton}
              </header>
              <div className="camera-layout">
                <figure className="camera-screen">
                  <div className="camera-image">
                    <Image key={photo.image} src={photo.image} alt={photo.alt} fill loading="eager"
                      sizes="(max-width: 650px) 84vw, (max-width: 950px) 80vw, 720px" />
                  </div>
                  <figcaption aria-live="polite">
                    <strong>{photo.title}</strong>
                    <span>{photo.caption}</span>
                  </figcaption>
                </figure>
                <div className="camera-controls">
                  {photoActions}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : panel && (
        <div className="panel">
          <header className="panel-heading">
            <h2 id="panel-title">{panelTitles[panel]}</h2>
            {panel === "resume" && (
              <div className="panel-links">
                <a href={owner.resume} target="_blank" rel="noreferrer"><FileText size={17} aria-hidden="true" /> Open PDF</a>
                <a href={owner.resume} download><Download size={17} aria-hidden="true" /> Download</a>
              </div>
            )}
            {closeButton}
          </header>

          <div className="panel-body">
            {panel === "resume" && (
              <figure className="resume-sheet">
                <Image className="resume-preview" src="/scene/resume-preview.webp" width={1005} height={1300} loading="eager"
                  sizes="(max-width: 650px) calc(100vw - 28px), (max-width: 1069px) 94vw, 1005px" alt="Preview of Andrew Liu’s resume. Open the PDF for selectable text." />
              </figure>
            )}

            {panel === "photos" && (
              <div className="photo-panel">
                <figure>
                  <div className="photo-image">
                    <Image key={photo.image} src={photo.image} alt={photo.alt} fill sizes="(max-width: 820px) 90vw, 720px" />
                  </div>
                  <figcaption aria-live="polite">
                    <h3>{photo.title}</h3>
                    <p>{photo.caption}</p>
                  </figcaption>
                </figure>
                {photoActions}
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
