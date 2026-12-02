import {
  ArrowLeft, ArrowRight, ChevronDown, Disc3, Ellipsis, ExternalLink, Headphones,
  Heart, Maximize2, MonitorSpeaker, Pause, Play, Repeat1, Shuffle, SkipBack, SkipForward, UsersRound, X,
} from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";

import { useSpotifyEmbed } from "@/lib/spotifyEmbed";
import "./portfolio-music.css";

const spotify = "https://open.spotify.com";
const art = "/scene/music/";
const storageKey = "portfolio-music-listening";

type Track = {
  id: string;
  title: string;
  artist: string;
  album: string;
  cover: string;
  duration: number;
  explicit?: boolean;
};

const [nights, fein, breathe, creepin, selfControl, goosebumps, dna, slowDancing, seeYouAgain, theHills, thinkinBoutYou, ghostTown] = [
  { id: "7eqoqGkKwgOaWNNHx90uEZ", title: "Nights", artist: "Frank Ocean", album: "Blonde", cover: "blond", duration: 307, explicit: true },
  { id: "42VsgItocQwOQC3XWZ8JNA", title: "FE!N", artist: "Travis Scott, Playboi Carti", album: "UTOPIA", cover: "utopia", duration: 191, explicit: true },
  { id: "5NAOhPAZ57eFAXr3qatS6i", title: "Breathe", artist: "Yeat", album: "2093", cover: "breathe", duration: 170 },
  { id: "2dHHgzDwk4BJdRwy9uXhTO", title: "Creepin’", artist: "Metro Boomin, The Weeknd, 21 Savage", album: "HEROES & VILLAINS", cover: "heroes", duration: 221, explicit: true },
  { id: "5GUYJTQap5F3RDQiCOJhrS", title: "Self Control", artist: "Frank Ocean", album: "Blonde", cover: "blond", duration: 249 },
  { id: "3GKCLqs7tpq9PaKwfU7tTp", title: "goosebumps", artist: "Travis Scott, Kendrick Lamar", album: "Birds in the Trap Sing McKnight", cover: "birds", duration: 243, explicit: true },
  { id: "6HZILIRieu8S0iqY8kIKhj", title: "DNA.", artist: "Kendrick Lamar", album: "DAMN.", cover: "damn", duration: 185, explicit: true },
  { id: "6rY5FAWxCdAGllYEOZMbjW", title: "SLOW DANCING IN THE DARK", artist: "Joji", album: "BALLADS 1", cover: "pastel", duration: 209, explicit: true },
  { id: "7KA4W4McWYRpgf0fWsJZWB", title: "See You Again", artist: "Tyler, The Creator, Kali Uchis", album: "Flower Boy", cover: "blue", duration: 180 },
  { id: "7fBv7CLKzipRk6EC6TWHOB", title: "The Hills", artist: "The Weeknd", album: "Beauty Behind the Madness", cover: "dark", duration: 242, explicit: true },
  { id: "7DfFc7a6Rwfi3YQMRbDMau", title: "Thinkin Bout You", artist: "Frank Ocean", album: "channel ORANGE", cover: "orange", duration: 200 },
  { id: "7vgTNTaEz3CsBZ1N4YQalM", title: "Ghost Town", artist: "Kanye West, PARTYNEXTDOOR", album: "ye", cover: "mountain", duration: 271, explicit: true },
] as [Track, Track, Track, Track, Track, Track, Track, Track, Track, Track, Track, Track];

const topTracks = [nights, fein, breathe, creepin, selfControl];
const recentSample = [nights, goosebumps, dna, slowDancing, seeYouAgain, theHills, thinkinBoutYou, ghostTown];
const catalog = new Map([...topTracks, ...recentSample].map((track) => [track.id, track]));

const artists = [
  { name: "Frank Ocean", portrait: "frank" },
  { name: "Kendrick Lamar", portrait: "kendrick" },
  { name: "Brent Faiyaz", portrait: "brent" },
  { name: "The Weeknd", portrait: "weeknd" },
  { name: "Joji", portrait: "joji" },
];

const playlists = [
  { title: "Late Nights", cover: "late-nights", tracks: [nights, creepin, selfControl, slowDancing, theHills] },
  { title: "On The Go", cover: "flight", tracks: [nights, fein, creepin, seeYouAgain] },
  { title: "Workout", cover: "workout", tracks: [fein, breathe, dna, goosebumps] },
  { title: "Focus", cover: "focus", tracks: [selfControl, nights, thinkinBoutYou] },
];
type Playlist = (typeof playlists)[number];
type Listening = { liked: string[]; recent: string[] };
type TrackView = "top" | "liked" | "playlist" | "history";
type Period = "sample" | "device";

const dashboardSections = [
  { id: "stats", label: "Stats" },
  { id: "artists", label: "Artists" },
  { id: "tracks", label: "Tracks" },
  { id: "playlists", label: "Playlists" },
  { id: "recent", label: "Recent" },
] as const;
type DashboardSection = (typeof dashboardSections)[number]["id"];
const shortScreenQuery = "(max-height: 440px), (max-width: 539px) and (max-height: 500px)";
const shortestScreenQuery = "(max-height: 360px), (max-width: 539px) and (max-height: 440px)";
const initialListening: Listening = { liked: [nights.id, breathe.id, creepin.id], recent: [] };
const bars = [43, 46, 64, 55, 79, 93, 80, 59, 78, 108, 87, 70, 68, 51];

function watchTrackPageSize(onChange: () => void) {
  const screen = window.matchMedia(shortScreenQuery);
  const shortest = window.matchMedia(shortestScreenQuery);
  screen.addEventListener("change", onChange);
  shortest.addEventListener("change", onChange);
  return () => {
    screen.removeEventListener("change", onChange);
    shortest.removeEventListener("change", onChange);
  };
}

function trackPageSize() {
  if (window.matchMedia(shortestScreenQuery).matches) return 2;
  return window.matchMedia(shortScreenQuery).matches ? 3 : 5;
}

function durationLabel(seconds: number) {
  const wholeSeconds = Math.max(0, Math.floor(seconds));
  return Math.floor(wholeSeconds / 60) + ":" + String(wholeSeconds % 60).padStart(2, "0");
}

function trackUrl(track: Track) {
  return spotify + "/track/" + track.id;
}

function artistUrl(name: string) {
  return spotify + "/search/" + encodeURIComponent(name);
}

function knownIds(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((id): id is string => typeof id === "string" && catalog.has(id)))];
}

function Cover({ track }: { track: Track }) {
  return <img src={art + track.cover + ".webp"} alt="" draggable={false} />;
}

function TrackName({ track }: { track: Track }) {
  return (
    <span className="music-track-name">
      <strong>{track.title}{track.explicit && <small aria-label="Explicit">E</small>}</strong>
      <span>{track.artist}</span>
    </span>
  );
}

function PeriodSelect({ label, value, onChange }: { label: string; value: Period; onChange: (period: Period) => void }) {
  return (
    <label className="music-period">
      <span className="portfolio-sr">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value === "device" ? "device" : "sample")}>
        <option value="sample">Last 4 weeks</option>
        <option value="device">On this device</option>
      </select>
      <ChevronDown aria-hidden="true" />
    </label>
  );
}

export default function PortfolioMusic({ closeButton }: { closeButton: ReactNode }) {
  const [saved, setSaved] = useState<Listening | null>(null);
  const [section, setSection] = useState<DashboardSection>("tracks");
  const [trackView, setTrackView] = useState<TrackView>("top");
  const [trackPage, setTrackPage] = useState(0);
  const [playlist, setPlaylist] = useState(playlists[0]);
  const [statsPeriod, setStatsPeriod] = useState<Period>("sample");
  const [tracksPeriod, setTracksPeriod] = useState<Period>("sample");
  const [queue, setQueue] = useState<Track[]>(topTracks);
  const [current, setCurrent] = useState(nights);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const [notice, setNotice] = useState("");
  const tracksPerPage = useSyncExternalStore(watchTrackPageSize, trackPageSize, () => 5);
  const connectTimer = useRef<number | undefined>(undefined);
  const tracksHeading = useRef<HTMLHeadingElement>(null);
  const playerToggle = useRef<HTMLButtonElement>(null);
  const player = useSpotifyEmbed(nights.id);
  const { playback } = player;
  const previousPlayback = useRef(playback);
  const listening = saved ?? initialListening;
  const history = listening.recent.flatMap((id) => catalog.get(id) ?? []);
  const liked = [...catalog.values()].filter(({ id }) => listening.liked.includes(id));
  const recent = [...history, ...recentSample.filter(({ id }) => !listening.recent.includes(id))].slice(0, 8);
  const activePlayback = playback.id === current.id ? playback : null;
  const position = activePlayback?.position ?? 0;
  const duration = activePlayback?.duration || current.duration;
  const playing = activePlayback?.playing ?? false;
  const deviceTracks = tracksPeriod === "device" ? history : topTracks;
  const visible = { top: deviceTracks, liked, playlist: playlist.tracks, history }[trackView];
  const pageCount = Math.max(1, Math.ceil(visible.length / tracksPerPage));
  const page = Math.min(trackPage, pageCount - 1);
  const pageStart = page * tracksPerPage;
  const pageTracks = visible.slice(pageStart, pageStart + tracksPerPage);
  const title = { top: tracksPeriod === "device" ? "Tracks opened" : "Top tracks", liked: "Liked songs", playlist: playlist.title, history: "Listening history" }[trackView];

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) ?? "null");
      if (stored) setSaved({ liked: knownIds(stored.liked), recent: knownIds(stored.recent) });
    } catch {
      // The dashboard is still usable without browser storage.
    }
  }, []);

  useEffect(() => {
    if (!saved) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(saved));
    } catch {
      // Keep the current session’s likes and history in memory.
    }
  }, [saved]);

  useEffect(() => () => window.clearTimeout(connectTimer.current), []);

  useEffect(() => {
    if (!playing) return;
    window.clearTimeout(connectTimer.current);
    setNotice("");
  }, [playing]);

  function toggleLike(track: Track) {
    setSaved((value) => {
      const state = value ?? initialListening;
      const liked = state.liked.includes(track.id)
        ? state.liked.filter((id) => id !== track.id)
        : [...state.liked, track.id];
      return { ...state, liked };
    });
  }

  function start(track: Track, nextQueue?: Track[]) {
    if (nextQueue) setQueue(nextQueue);
    setCurrent(track);
    setSaved((value) => {
      const state = value ?? initialListening;
      return { ...state, recent: [track.id, ...state.recent.filter((id) => id !== track.id)] };
    });
    if (track.id === current.id && playing) return;
    player.play(track.id);
    window.clearTimeout(connectTimer.current);
    if (player.status === "unavailable") {
      setShowPlayer(true);
      setNotice("Open this track in Spotify if the embedded player is unavailable.");
      return;
    }
    setNotice("Starting Spotify…");
    connectTimer.current = window.setTimeout(() => {
      setShowPlayer(true);
      setNotice("Press play in the Spotify player to continue.");
    }, 3500);
  }

  function startPlaylist(item: Playlist) {
    setPlaylist(item);
    showTrackView("playlist");
    start(item.tracks[0], item.tracks);
  }

  function step(direction: 1 | -1, wrap = true) {
    const index = queue.findIndex(({ id }) => id === current.id);
    const otherTracks = queue.filter(({ id }) => id !== current.id);
    const nextIndex = index + direction;
    if (direction === 1 && shuffle && otherTracks.length && (wrap || nextIndex < queue.length)) {
      start(otherTracks[Math.floor(Math.random() * otherTracks.length)]);
    } else if (wrap || (nextIndex >= 0 && nextIndex < queue.length)) {
      start(queue[(nextIndex + queue.length) % queue.length]);
    }
  }

  useEffect(() => {
    const previous = previousPlayback.current;
    previousPlayback.current = playback;
    const ended = previous.id === playback.id && previous.playing && !playback.playing && !playback.buffering
      && previous.duration > 0 && Math.max(previous.position, playback.position) >= previous.duration - 0.75;
    if (!ended) return;
    if (repeat) {
      player.seek(0);
      player.play(current.id);
    } else {
      step(1, false);
    }
  });

  function togglePlayback() {
    if (playing) {
      window.clearTimeout(connectTimer.current);
      player.pause();
    } else {
      start(current);
    }
  }

  function showTrackView(view: TrackView) {
    setSection("tracks");
    setTrackView(view);
    setTrackPage(0);
    window.requestAnimationFrame(() => tracksHeading.current?.focus());
  }

  const sample = statsPeriod === "sample";
  const stats = [
    { Icon: Headphones, number: sample ? 312 : history.length, label: sample ? "songs played" : "songs opened" },
    { Icon: UsersRound, number: sample ? 58 : new Set(history.flatMap(({ artist }) => artist.split(", "))).size, label: "artists" },
    { Icon: Disc3, number: sample ? 94 : new Set(history.map(({ album }) => album)).size, label: "albums" },
  ];

  return (
    <div className="music-screen" onKeyDown={(event) => {
      if (event.key === "Escape" && showPlayer) {
        event.preventDefault();
        event.stopPropagation();
        setShowPlayer(false);
        playerToggle.current?.focus();
      }
    }}>
      <header className="music-hero">
        {closeButton}
        <img src={art + "portrait.webp"} alt="" className="music-portrait" />
        <div className="music-hero-copy">
          <h2 id="panel-title" tabIndex={-1}>Music</h2>
          <p>What I’m listening to, my favorite artists, and a few curated playlists.</p>
          <div className="music-hero-actions">
            <button className="music-pill music-primary" type="button" onClick={() => startPlaylist(playlists[0])}>
              <Play aria-hidden="true" /> Play My Mix
            </button>
            <button className="music-pill" type="button" aria-pressed={trackView === "liked"}
              onClick={() => showTrackView(trackView === "liked" ? "top" : "liked")}>
              <Heart aria-hidden="true" /> Liked Songs
            </button>
            <details className="music-menu">
              <summary className="music-pill music-icon" aria-label="More music options"><Ellipsis aria-hidden="true" /></summary>
              <div className="music-menu-content">
                <a href={spotify} target="_blank" rel="noreferrer">Open Spotify <ExternalLink aria-hidden="true" /></a>
                <button type="button" onClick={(event) => {
                  event.currentTarget.closest("details")?.removeAttribute("open");
                  showTrackView("history");
                }}>View listening history</button>
                <p>The four-week stats and starting history are sample data. Likes and opened tracks stay in this browser.</p>
              </div>
            </details>
          </div>
        </div>
      </header>

      <div className="music-dashboard" data-section={section}>
        <div className="music-section-picker" role="group" aria-label="Music sections">
          {dashboardSections.map(({ id, label }) => (
            <button key={id} type="button" aria-pressed={section === id}
              aria-controls={"music-section-" + id} onClick={() => setSection(id)}>{label}</button>
          ))}
        </div>
        <section className="music-stats" id="music-section-stats" aria-labelledby="music-stats-heading">
          <div className="music-heading">
            <h3 id="music-stats-heading" title={sample ? "Sample listening stats" : undefined}>Listening stats</h3>
            <PeriodSelect label="Listening stats period" value={statsPeriod} onChange={setStatsPeriod} />
          </div>
          <div className="music-card music-stat-card">
            <div className="music-stat-total">
              <div><strong>{sample ? "2,417" : history.length}</strong><span>{sample ? "minutes listened" : "tracks opened here"}</span></div>
              {sample && <div className="music-chart" aria-hidden="true">
                {bars.map((height, index) => <i key={index} style={{ "--bar": (height / 108 * 100) + "%", "--strength": .45 + height / 190 } as CSSProperties} />)}
              </div>}
            </div>
            <dl className="music-stat-details">
              {stats.map(({ Icon, number, label }) => (
                <div key={label}>
                  <Icon aria-hidden="true" />
                  <dt>{label}</dt><dd>{number}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="music-artists" id="music-section-artists" aria-labelledby="music-artists-heading">
          <div className="music-heading">
            <h3 id="music-artists-heading">Favorite artists</h3>
            <details className="music-menu">
              <summary className="music-section-action">View all <ArrowRight aria-hidden="true" /></summary>
              <div className="music-menu-content">
                {artists.map(({ name }) => <a key={name} href={artistUrl(name)} target="_blank" rel="noreferrer">{name} <ExternalLink aria-hidden="true" /></a>)}
              </div>
            </details>
          </div>
          <ul className="music-artist-list">
            {artists.map(({ name, portrait }) => (
              <li key={name}>
                <a href={artistUrl(name)} target="_blank" rel="noreferrer">
                  <img src={art + "artist-" + portrait + ".webp"} alt="" />
                  <span>{name}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="music-tracks" id="music-section-tracks" aria-labelledby="music-tracks-heading">
          <div className="music-heading">
            <h3 id="music-tracks-heading" ref={tracksHeading} tabIndex={-1}>{title}</h3>
            {trackView === "top"
              ? <PeriodSelect label="Top tracks period" value={tracksPeriod} onChange={(period) => {
                setTracksPeriod(period);
                setTrackPage(0);
              }} />
              : <button className="music-section-action" type="button" onClick={() => showTrackView("top")}>Top tracks <ArrowRight aria-hidden="true" /></button>}
          </div>
          <div className="music-card music-track-card">
            <ol start={pageStart + 1} style={{ "--track-rows": tracksPerPage } as CSSProperties}>
              {pageTracks.map((track, index) => (
                <li key={track.id}>
                  <span className="music-rank">{pageStart + index + 1}</span>
                  <button className="music-track" type="button" aria-label={"Play " + track.title + " by " + track.artist} onClick={() => start(track, visible)}>
                    <Cover track={track} />
                    <TrackName track={track} />
                  </button>
                  <button className="music-icon music-like" type="button" aria-pressed={listening.liked.includes(track.id)}
                    aria-label={"Like " + track.title} onClick={() => toggleLike(track)}>
                    <Heart aria-hidden="true" />
                  </button>
                  <span className="music-track-duration">{durationLabel(track.duration)}</span>
                  <details className="music-menu">
                    <summary className="music-icon" aria-label={"Options for " + track.title}><Ellipsis aria-hidden="true" /></summary>
                    <div className="music-menu-content">
                      <button type="button" onClick={(event) => {
                        event.currentTarget.closest("details")?.removeAttribute("open");
                        setQueue((items) => [...items.filter(({ id }) => id !== track.id || id === current.id), ...(current.id === track.id ? [] : [track])]);
                        setNotice(current.id === track.id ? "This track is selected." : "Added " + track.title + " to the queue.");
                      }}>Add to queue</button>
                      <a href={trackUrl(track)} target="_blank" rel="noreferrer">Open in Spotify <ExternalLink aria-hidden="true" /></a>
                    </div>
                  </details>
                </li>
              ))}
            </ol>
            {visible.length === 0 && <p className="music-empty">{trackView === "liked" ? "Use the heart button to save a song." : "Tracks you open here will appear in this list."}</p>}
            {pageCount > 1 && (
              <div className="music-track-pages" role="group" aria-label="Track pages">
                <button className="music-icon" type="button" aria-label="Previous track page"
                  aria-disabled={page === 0} onClick={() => setTrackPage(Math.max(0, page - 1))}><ArrowLeft aria-hidden="true" /></button>
                <span aria-live="polite">{page + 1} / {pageCount}</span>
                <button className="music-icon" type="button" aria-label="Next track page"
                  aria-disabled={page === pageCount - 1} onClick={() => setTrackPage(Math.min(pageCount - 1, page + 1))}><ArrowRight aria-hidden="true" /></button>
              </div>
            )}
          </div>
        </section>

        <section className="music-playlists" id="music-section-playlists" aria-labelledby="music-playlists-heading">
          <div className="music-heading">
            <h3 id="music-playlists-heading">My playlists</h3>
            <details className="music-menu">
              <summary className="music-section-action">View all <ArrowRight aria-hidden="true" /></summary>
              <div className="music-menu-content">
                {playlists.map((item) => <button type="button" key={item.title} onClick={(event) => {
                  event.currentTarget.closest("details")?.removeAttribute("open");
                  setPlaylist(item);
                  showTrackView("playlist");
                }}>{item.title}</button>)}
              </div>
            </details>
          </div>
          <div className="music-playlist-grid">
            {playlists.map((item, index) => (
              <button className="music-card music-playlist" type="button" key={item.title}
                aria-label={"Play " + item.title + " playlist"} aria-pressed={trackView === "playlist" && playlist === item}
                data-featured={index === 0 ? "" : undefined} onClick={() => startPlaylist(item)}>
                <span className="music-playlist-art">
                  <img src={art + item.cover + ".webp"} alt="" />
                  <span className="music-playlist-play"><Play aria-hidden="true" /></span>
                </span>
                <span className="music-playlist-copy"><strong>{item.title}</strong><span>{item.tracks.length} songs</span></span>
              </button>
            ))}
          </div>
        </section>

        <section className="music-recent" id="music-section-recent" aria-labelledby="music-recent-heading">
          <div className="music-heading">
            <h3 id="music-recent-heading">Recently played</h3>
            <button className="music-section-action" type="button" onClick={() => showTrackView("history")}>View history <ArrowRight aria-hidden="true" /></button>
          </div>
          <ul className="music-recent-grid">
            {recent.map((track) => (
              <li key={track.id}>
                <button type="button" aria-label={"Play " + track.title + " from recently played"} onClick={() => start(track, recent)}>
                  <Cover track={track} />
                  <span><strong>{track.title}</strong><small>{track.artist}</small></span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="music-player-wrap">
        <section className="music-player-details music-card" aria-label="Spotify embedded player" inert={!showPlayer} data-open={showPlayer}>
          <div className="music-heading">
            <a href={trackUrl(current)} target="_blank" rel="noreferrer">Open in Spotify <ExternalLink aria-hidden="true" /></a>
            <button className="music-icon" type="button" aria-label="Close Spotify player" onClick={() => {
              setShowPlayer(false);
              playerToggle.current?.focus();
            }}><X aria-hidden="true" /></button>
          </div>
          {notice && <p>{notice}</p>}
          <div ref={player.mount} />
          {player.status === "unavailable" && showPlayer && (
            <iframe title={"Spotify player for " + current.title} src={spotify + "/embed/track/" + current.id + "?theme=0"}
              width="100%" height="152" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" />
          )}
        </section>

        <section className="music-player" aria-label="Now playing">
          <div className="music-now" aria-live="polite">
            <Cover track={current} />
            <TrackName track={current} />
            <button className="music-icon music-like" type="button" aria-label={"Like current track " + current.title}
              aria-pressed={listening.liked.includes(current.id)} onClick={() => toggleLike(current)}><Heart aria-hidden="true" /></button>
          </div>
          <div className="music-transport" role="group" aria-label="Playback">
            <button className="music-icon music-mode" type="button" aria-label="Shuffle queue" aria-pressed={shuffle} onClick={() => setShuffle(!shuffle)}><Shuffle aria-hidden="true" /></button>
            <button className="music-icon" type="button" aria-label="Previous track" onClick={() => step(-1)}><SkipBack aria-hidden="true" /></button>
            <button className="music-icon music-toggle" type="button" aria-label={playing ? "Pause" : "Play current track"} onClick={togglePlayback}>
              {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            </button>
            <button className="music-icon" type="button" aria-label="Next track" onClick={() => step(1)}><SkipForward aria-hidden="true" /></button>
            <button className="music-icon music-mode" type="button" aria-label="Repeat track" aria-pressed={repeat} onClick={() => setRepeat(!repeat)}><Repeat1 aria-hidden="true" /></button>
          </div>
          <div className="music-progress">
            <span>{durationLabel(position)}</span>
            <input type="range" aria-label="Playback position" aria-valuetext={durationLabel(position) + " of " + durationLabel(duration)}
              min={0} max={duration} step={1} value={Math.min(position, duration)}
              disabled={!activePlayback?.duration} onChange={(event) => player.seek(Number(event.target.value))}
              style={{ "--progress": Math.min(100, position / duration * 100) + "%" } as CSSProperties} />
            <span>{durationLabel(duration)}</span>
          </div>
          <div className="music-player-actions">
            <a className="music-icon" href={trackUrl(current)} target="_blank" rel="noreferrer" aria-label="Open current track in Spotify"><MonitorSpeaker aria-hidden="true" /></a>
            <button ref={playerToggle} className="music-icon" type="button" aria-label="Spotify playback controls"
              aria-expanded={showPlayer} onClick={() => setShowPlayer(!showPlayer)}><Maximize2 aria-hidden="true" /></button>
          </div>
          <span className="portfolio-sr" role="status">{notice}</span>
        </section>
      </div>
    </div>
  );
}
