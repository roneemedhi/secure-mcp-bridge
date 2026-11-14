import { useEffect, useRef } from 'react';
import {
  VideoCanvas,
  VideoPausedContext,
  type VideoAspectRatio,
  useVideoAudio,
  useVideoPlayer,
} from '@/lib/video';
import { AnimatePresence } from 'framer-motion';
import { Scene1 } from './video_scenes/Scene1';
import { Scene2 } from './video_scenes/Scene2';
import { Scene3 } from './video_scenes/Scene3';
import { Scene4 } from './video_scenes/Scene4';
import { Scene5 } from './video_scenes/Scene5';
import { Scene6 } from './video_scenes/Scene6';

export const SCENE_DURATIONS = {
  boundary: 3462,
  context: 4038,
  protocol: 4038,
  security: 4039,
  simulator: 4615,
  resolution: 3808,
};

const VIDEO_ASPECT_RATIO: VideoAspectRatio = '16:9';
const SCENE_COMPONENTS = [Scene1, Scene2, Scene3, Scene4, Scene5, Scene6];
const SCENE_KEYS = Object.keys(SCENE_DURATIONS);
const SCENE_START_SEC: Record<string, number> = (() => {
  const offsets: Record<string, number> = {};
  let total = 0;
  for (const [key, ms] of Object.entries(SCENE_DURATIONS)) {
    offsets[key] = total / 1000;
    total += ms;
  }
  return offsets;
})();

interface VideoTemplateProps {
  durations?: Record<string, number>;
  loop?: boolean;
  paused?: boolean;
  muted?: boolean;
  onSceneChange?: (sceneKey: string) => void;
}

export default function VideoTemplate({
  durations = SCENE_DURATIONS,
  loop = true,
  paused = false,
  muted = false,
  onSceneChange,
}: VideoTemplateProps = {}) {
  const { currentScene, currentSceneKey } = useVideoPlayer({ durations, loop, paused });
  const audio = useVideoAudio();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastSceneKeyRef = useRef<string | null>(null);
  const sceneKey = currentSceneKey.replace(/_r[12]$/, '');
  const Scene = SCENE_COMPONENTS[SCENE_KEYS.indexOf(sceneKey)] ?? Scene1;

  useEffect(() => {
    onSceneChange?.(currentSceneKey);
  }, [currentSceneKey, onSceneChange]);

  useEffect(() => {
    const element = audioRef.current;
    if (!element) return;
    element.volume = 0.42;
    if (paused || audio.paused) {
      element.pause();
      return;
    }
    if (lastSceneKeyRef.current !== currentSceneKey) {
      lastSceneKeyRef.current = currentSceneKey;
      const target = SCENE_START_SEC[sceneKey] ?? 0;
      if (Math.abs(element.currentTime - target) > 0.18) element.currentTime = target;
    }
    element.play().catch(() => {});
  }, [audio.paused, currentSceneKey, muted, paused, sceneKey]);

  return (
    <VideoPausedContext.Provider value={paused || audio.paused}>
      <VideoCanvas
        aspectRatio={VIDEO_ASPECT_RATIO}
        className="fw-canvas"
        style={{ backgroundColor: 'var(--fw-paper)' }}
      >
        <AnimatePresence mode="sync" initial={false}>
          <Scene key={currentSceneKey} />
        </AnimatePresence>
        <audio
          ref={audioRef}
          src={`${import.meta.env.BASE_URL}audio/bg_music.mp3`}
          preload="auto"
          autoPlay
          muted={muted || audio.muted}
        />
      </VideoCanvas>
      <span className="sr-only" aria-hidden="true">Scene {currentScene + 1} of 6</span>
    </VideoPausedContext.Provider>
  );
}
