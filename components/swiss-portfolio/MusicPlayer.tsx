"use client";

import { useEffect, useRef, useState } from "react";

const TRACKS = [
  {
    src: "/music/Chill Lofi Hip Hop 3-Minute Bliss for Relaxation & Focus.mp3",
    title: "Chill Lofi Hip Hop",
    sub: "3-Minute Bliss for Relaxation & Focus",
  },
  {
    src: "/music/hungry cat.mp3",
    title: "hungry cat",
    sub: "",
  },
  {
    src: "/music/If The Sun Burns Out Tonight ft. Grabbitz, Oli Sykes, Courtney LaPlante VALORANT Champions 2026.mp3",
    title: "If The Sun Burns Out Tonight",
    sub: "ft. Grabbitz, Oli Sykes, Courtney LaPlante",
  },
  {
    src: "/music/Naruto Shippuden - Opening 19 v3 Blood Circulator.mp3",
    title: "Naruto Shippuden · Opening 19",
    sub: "v3 — Blood Circulator",
  },
  {
    src: "/music/silly cat.mp3",
    title: "silly cat",
    sub: "",
  },
];

function Equalizer() {
  return (
    <span className="music-eq" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  );
}

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const playingRef = useRef(false);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);

  const updatePlaying = (value: boolean) => {
    playingRef.current = value;
    setPlaying(value);
  };

  const play = () => {
    void audioRef.current?.play().then(() => updatePlaying(true)).catch(() => updatePlaying(false));
  };

  const pause = () => {
    audioRef.current?.pause();
    updatePlaying(false);
  };

  const select = (next: number) => {
    setIndex((next + TRACKS.length) % TRACKS.length);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.load();
    if (playingRef.current) void audio.play().catch(() => updatePlaying(false));
  }, [index]);

  const togglePlayer = () => {
    if (open) {
      setOpen(false);
      return;
    }
    setOpen(true);
    if (!playing) play();
  };

  const startFromHover = () => {
    if (open) return;
    setOpen(true);
    if (!playing) play();
  };

  const track = TRACKS[index];

  return (
    <>
      <button
        className="m-icon music-toggle"
        type="button"
        aria-label={open ? "Close music player" : "Play music"}
        aria-expanded={open}
        onMouseEnter={startFromHover}
        onClick={togglePlayer}
      >
        <svg className="m-icon__glyph" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 18V6.5l10-2V16" />
          <circle cx="6.5" cy="18" r="2.5" />
          <circle cx="16.5" cy="16" r="2.5" />
        </svg>
        {playing && <Equalizer />}
      </button>

      {open && (
        <div className="music-card" role="dialog" aria-label="Music player">
          <div className="music-card__head">
            <span className="m-text-3">Now playing</span>
            <button
              className="music-card__close"
              type="button"
              aria-label="Close player"
              onClick={() => setOpen(false)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
            </button>
          </div>

          <div className="music-card__body">
            <div className="music-card__controls">
              <button className="music-card__skip" type="button" aria-label="Previous track" onClick={() => select(index - 1)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14M19 5L9 12l10 7z" /></svg>
              </button>
              <button
                className="music-card__play"
                type="button"
                aria-label={playing ? "Pause" : "Play"}
                onClick={() => (playing ? pause() : play())}
              >
                {playing ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h3v14H8zM13 5h3v14h-3z" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l12 7-12 7z" /></svg>
                )}
              </button>
              <button className="music-card__skip" type="button" aria-label="Next track" onClick={() => select(index + 1)}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 5v14M5 5l10 7-10 7z" /></svg>
              </button>
            </div>
            <div className="min-w-0">
              <p className="music-card__title">{track.title}</p>
              {track.sub && <p className="m-text-3 music-card__sub">{track.sub}</p>}
            </div>
            {playing && <Equalizer />}
          </div>

          <ul className="music-tracklist">
            {TRACKS.map((item, i) => (
              <li key={item.src}>
                <button
                  type="button"
                  aria-current={i === index}
                  onClick={() => select(i)}
                >
                  <span>{i + 1}. {item.title}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <audio
        ref={audioRef}
        src={track.src}
        preload="metadata"
        onEnded={() => select(index + 1)}
      />
    </>
  );
}
