import Image from "next/image";
import { ArrowLeft, Dumbbell, Images, MountainSnow, Snowflake, Trophy, Volleyball, Waves, X } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";

import { sportPhotos } from "@/data/content";
import "./portfolio-sports.css";

type Sport = keyof typeof sportPhotos;

const sports = [
  {
    title: "Skating",
    description: "Recreational and seasonal.",
    image: "/scene/desktop/sports-pixel-skating.webp",
    Icon: Snowflake,
  },
  {
    title: "Swimming",
    description: "U11 backstroke national gold.",
    image: "/scene/desktop/sports-pixel-swimming.webp",
    Icon: Waves,
  },
  {
    title: "Snowboarding",
    description: "Recreational and seasonal.",
    image: "/scene/desktop/sports-pixel-snowboarding.webp",
    Icon: MountainSnow,
  },
  {
    title: "Calisthenics & Weight Lifting",
    description: "Bodyweight exercises and strength training.",
    image: "/scene/desktop/sports-pixel-strength-training.webp",
    Icon: Dumbbell,
  },
] as const;

export default function PortfolioSports({ onBack }: { onBack: () => void }) {
  const [selectedSport, setSelectedSport] = useState<Sport | null>(null);
  const galleryRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const photos = selectedSport ? sportPhotos[selectedSport] : [];
  const photoSizes = photos.length === 1
    ? "(max-width: 896px) 90vw, 832px"
    : "(max-width: 580px) 90vw, 420px";

  useLayoutEffect(() => {
    if (selectedSport && !galleryRef.current?.open) galleryRef.current?.showModal();
  }, [selectedSport]);

  function galleryButton(sport: Sport) {
    return (
      <button
        className="sports-gallery-trigger"
        type="button"
        aria-label={`View ${sport} photos`}
        aria-haspopup="dialog"
        onClick={(event) => {
          triggerRef.current = event.currentTarget;
          setSelectedSport(sport);
        }}
      >
        <Images aria-hidden="true" />
      </button>
    );
  }

  return (
    <div className="sports-screen">
      <header className="sports-hero">
        <button className="sports-back" type="button" onClick={onBack}>
          <ArrowLeft aria-hidden="true" /> More
        </button>
        <h2 id="panel-title" tabIndex={-1}>
          <Volleyball aria-hidden="true" /> <span>Sports</span>
        </h2>
        <p>A few of the sports that keep me active outside of school and code.</p>
      </header>

      <div className="sports-cards">
        <article className="sports-feature">
          <div className="sports-feature-image">
            <Image src="/scene/desktop/sports-pixel-badminton.webp" alt="" fill unoptimized />
          </div>
          <div className="sports-feature-copy">
            <h3>Badminton</h3>
            <p className="sports-ranking"><Trophy aria-hidden="true" /> U19 Doubles Top 20 in Canada</p>
            <p>Competed in U19 singles and doubles at the national level.</p>
          </div>
          <div className="sports-highlights">
            <h4>Highlights</h4>
            <ul>
              <li>U19 Doubles – Top 20 in Canada</li>
              <li>Provincial and national tournaments</li>
              <li>Retired (2015–2024)</li>
            </ul>
          </div>
          {galleryButton("Badminton")}
        </article>

        <div className="sports-card-grid">
          {sports.map(({ title, description, image, Icon }) => (
            <article className="sports-card" key={title}>
              <Image src={image} alt="" width={1144} height={502} unoptimized />
              <div className="sports-card-copy">
                <Icon aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </div>
              {galleryButton(title)}
            </article>
          ))}
        </div>
      </div>

      <dialog
        className="sports-gallery"
        ref={galleryRef}
        aria-labelledby="sports-gallery-title"
        onCancel={(event) => event.stopPropagation()}
        onClose={() => {
          setSelectedSport(null);
          triggerRef.current?.focus({ preventScroll: true });
        }}
      >
        <header className="sports-gallery-header">
          <h3 id="sports-gallery-title">{selectedSport} photos</h3>
          <button className="sports-gallery-close" type="button" aria-label="Close photo gallery" onClick={() => galleryRef.current?.close()}>
            <X aria-hidden="true" />
          </button>
        </header>
        {photos.length ? (
          <ul className="sports-gallery-grid">
            {photos.map(({ src, alt }) => (
              <li key={src}>
                <Image src={src} alt={alt} fill sizes={photoSizes} />
              </li>
            ))}
          </ul>
        ) : (
          <p>Photos coming soon.</p>
        )}
      </dialog>
    </div>
  );
}
