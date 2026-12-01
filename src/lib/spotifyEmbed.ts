import { useEffect, useRef, useState } from "react";

type SpotifyPlayback = {
  playingURI: string;
  isPaused: boolean;
  isBuffering: boolean;
  duration: number;
  position: number;
};

type SpotifyController = {
  addListener(event: "ready", listener: () => void): void;
  addListener(event: "playback_update", listener: (event: { data: SpotifyPlayback }) => void): void;
  loadEntity(uri: string): void;
  play(): void;
  pause(): void;
  seek(seconds: number): void;
  destroy(): void;
};

type SpotifyAPI = {
  createController(element: HTMLElement, options: { uri: string; width: string; height: number }, callback: (controller: SpotifyController) => void): void;
};

let apiRequest: Promise<SpotifyAPI> | undefined;

function loadSpotifyAPI() {
  if (apiRequest) return apiRequest;

  const host = window as Window & { onSpotifyIframeApiReady?: (api: SpotifyAPI) => void };
  const script = document.createElement("script");
  script.src = "https://open.spotify.com/embed/iframe-api/v1";
  script.async = true;

  apiRequest = new Promise<SpotifyAPI>((resolve, reject) => {
    function fail() {
      delete host.onSpotifyIframeApiReady;
      script.remove();
      reject(new Error("Spotify’s embedded player could not load."));
    }

    const timeout = window.setTimeout(fail, 10000);
    script.onerror = () => {
      window.clearTimeout(timeout);
      fail();
    };
    host.onSpotifyIframeApiReady = (api) => {
      window.clearTimeout(timeout);
      delete host.onSpotifyIframeApiReady;
      resolve(api);
    };
    document.head.append(script);
  }).catch((error) => {
    apiRequest = undefined;
    throw error;
  });

  return apiRequest;
}

const initialPlayback = { id: "", position: 0, duration: 0, playing: false, buffering: false };

export function useSpotifyEmbed(initialTrack: string) {
  const mount = useRef<HTMLDivElement>(null);
  const controller = useRef<SpotifyController | null>(null);
  const requestedTrack = useRef(initialTrack);
  const playOnReady = useRef(false);
  const connected = useRef(false);
  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">("loading");
  const [playback, setPlayback] = useState(initialPlayback);

  useEffect(() => {
    const container = mount.current;
    if (!container) return;

    let active = true;
    const placeholder = document.createElement("div");
    container.append(placeholder);

    void loadSpotifyAPI().then((api) => {
      if (!active) return;

      const loadedTrack = requestedTrack.current;
      api.createController(placeholder, { uri: `spotify:track:${loadedTrack}`, width: "100%", height: 152 }, (player) => {
        if (!active) {
          player.destroy();
          return;
        }

        controller.current = player;
        container.querySelector("iframe")?.setAttribute("title", "Spotify audio player");
        player.addListener("ready", () => {
          if (!active) return;
          setStatus("ready");
          if (connected.current) return;
          connected.current = true;
          if (requestedTrack.current !== loadedTrack) player.loadEntity(`spotify:track:${requestedTrack.current}`);
          if (playOnReady.current) player.play();
        });
        player.addListener("playback_update", ({ data }) => {
          const id = data.playingURI?.split(":").at(-1);
          if (!active || id !== requestedTrack.current) return;

          setPlayback({
            id,
            position: data.position / 1000,
            duration: data.duration / 1000,
            playing: !data.isPaused && !data.isBuffering,
            buffering: data.isBuffering,
          });
        });
      });
    }).catch(() => {
      if (active) setStatus("unavailable");
    });

    const timeout = window.setTimeout(() => {
      if (!connected.current) setStatus("unavailable");
    }, 12000);

    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.current?.destroy();
      controller.current = null;
      connected.current = false;
      container.replaceChildren();
    };
  }, []);

  useEffect(() => {
    if (!playback.playing || playback.duration <= 0) return;

    // A preview can end without a final event when Spotify shows its sign-in prompt.
    const remaining = Math.max(0, playback.duration - playback.position);
    const timeout = window.setTimeout(() => {
      setPlayback({ ...playback, position: playback.duration, playing: false });
    }, (remaining + .4) * 1000);
    return () => window.clearTimeout(timeout);
  }, [playback]);

  function play(id: string) {
    const changed = requestedTrack.current !== id;
    requestedTrack.current = id;
    playOnReady.current = true;
    if (changed) setPlayback({ ...initialPlayback, id });
    if (!connected.current) return;

    if (changed) controller.current?.loadEntity(`spotify:track:${id}`);
    controller.current?.play();
  }

  function pause() {
    playOnReady.current = false;
    controller.current?.pause();
  }

  function seek(seconds: number) {
    setPlayback((value) => value.duration ? { ...value, position: seconds } : value);
    controller.current?.seek(seconds);
  }

  return { mount, status, playback, play, pause, seek };
}
