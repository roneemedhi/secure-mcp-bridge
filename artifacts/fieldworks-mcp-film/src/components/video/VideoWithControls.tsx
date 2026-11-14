import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Pause, Play, Repeat, Volume2, VolumeX } from 'lucide-react';
import VideoTemplate, { SCENE_DURATIONS } from './VideoTemplate';
import { useSceneControls } from './useSceneControls';

const SCENE_DETAILS: Record<string, { title: string; filePath: string }> = {
  boundary: { title: 'The boundary', filePath: 'src/components/video/video_scenes/Scene1.tsx' },
  context: { title: 'Context with limits', filePath: 'src/components/video/video_scenes/Scene2.tsx' },
  protocol: { title: 'The request path', filePath: 'src/components/video/video_scenes/Scene3.tsx' },
  security: { title: 'Security controls', filePath: 'src/components/video/video_scenes/Scene4.tsx' },
  simulator: { title: 'The simulator', filePath: 'src/components/video/video_scenes/Scene5.tsx' },
  resolution: { title: 'The takeaway', filePath: 'src/components/video/video_scenes/Scene6.tsx' },
};

const formatTime = (ms: number) => {
  const sec = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
};

export default function VideoWithControls() {
  const isIframed = typeof window !== 'undefined' && window.self !== window.top;
  const player = useSceneControls(SCENE_DURATIONS);
  const [muted, setMuted] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [tapPinned, setTapPinned] = useState(false);
  const sensorRef = useRef<HTMLDivElement | null>(null);
  const handleJumpTo = useCallback((index: number) => {
    player.jumpTo(index);
    const key = player.sceneKeys[index];
    const details = SCENE_DETAILS[key];
    if (!details) return;
    window.parent.postMessage({
      type: 'REPLIT_VIDEO_SCENE_SELECTED',
      payload: {
        sceneIndex: index,
        sceneCount: player.sceneKeys.length,
        sceneTitle: details.title,
        filePath: details.filePath,
        lineNumber: 1,
      },
    }, '*');
  }, [player.jumpTo, player.sceneKeys]);

  useEffect(() => {
    if (!player.paused) return;
    const running = document.getAnimations().filter((animation) => animation.playState === 'running');
    running.forEach((animation) => animation.pause());
    return () => running.forEach((animation) => animation.play());
  }, [player.paused]);

  useEffect(() => {
    if (!(collapsed && tapPinned)) return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'mouse') return;
      if (sensorRef.current && !sensorRef.current.contains(event.target as Node)) setTapPinned(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [collapsed, tapPinned]);

  if (!isIframed) return <VideoTemplate />;
  const barVisible = !collapsed || hovering || tapPinned;
  const toggleCollapsed = () => {
    setCollapsed((current) => {
      if (!current) {
        setHovering(false);
        setTapPinned(false);
      }
      return !current;
    });
  };

  return (
    <div className="relative h-screen w-full">
      <VideoTemplate
        key={player.mountKey}
        durations={player.durations}
        loop
        paused={player.paused}
        muted={muted}
        onSceneChange={player.onSceneChange}
      />
      <div
        ref={sensorRef}
        className="fw-control-sensor"
        onPointerEnter={(event) => event.pointerType === 'mouse' && setHovering(true)}
        onPointerLeave={(event) => event.pointerType === 'mouse' && setHovering(false)}
        onPointerDown={(event) => event.pointerType !== 'mouse' && collapsed && setTapPinned(true)}
      >
        <div className="flex-1" aria-hidden="true" />
        <div className={`fw-control-bar ${barVisible ? 'fw-control-visible' : 'fw-control-hidden'}`} aria-hidden={!barVisible}>
          <button className="fw-control-button" onClick={player.togglePause} aria-label={player.paused ? 'Play' : 'Pause'} title={player.paused ? 'Play' : 'Pause'}>
            {player.paused ? <Play /> : <Pause />}
          </button>
          <button className={`fw-control-button ${player.locked ? 'fw-control-selected' : ''}`} onClick={player.toggleLock} aria-label={player.locked ? 'Stop looping this scene' : 'Loop this scene'} aria-pressed={player.locked} title={player.locked ? 'Loop current scene: on' : 'Loop current scene: off'}>
            <Repeat />
          </button>
          <button className="fw-control-button" onClick={() => setMuted((value) => !value)} aria-label={muted ? 'Unmute audio' : 'Mute audio'} title={muted ? 'Unmute audio' : 'Mute audio'}>
            {muted ? <VolumeX /> : <Volume2 />}
          </button>
          <div className="fw-control-divider" />
          <PlaybackStatus
            sceneKeys={player.sceneKeys}
            activeIndex={player.activeIndex}
            activeDuration={player.activeDuration}
            activeStartTime={player.activeStartTime}
            totalDuration={player.totalDuration}
            tick={player.tick}
            paused={player.paused}
            onJumpTo={handleJumpTo}
          />
          <button className="fw-control-button" onClick={toggleCollapsed} aria-label={collapsed ? 'Show controls' : 'Hide controls'} aria-expanded={!collapsed}>
            {collapsed ? <ChevronUp /> : <ChevronDown />}
          </button>
        </div>
      </div>
    </div>
  );
}

function PlaybackStatus({
  sceneKeys,
  activeIndex,
  activeDuration,
  activeStartTime,
  totalDuration,
  tick,
  paused,
  onJumpTo,
}: {
  sceneKeys: string[];
  activeIndex: number;
  activeDuration: number;
  activeStartTime: number;
  totalDuration: number;
  tick: number;
  paused: boolean;
  onJumpTo: (index: number) => void;
}) {
  const [elapsed, setElapsed] = useState(0);
  const elapsedBaseRef = useRef(0);

  useEffect(() => {
    elapsedBaseRef.current = 0;
    setElapsed(0);
  }, [tick]);
  useEffect(() => {
    if (paused) return;
    const start = performance.now();
    const id = window.setInterval(() => setElapsed(elapsedBaseRef.current + performance.now() - start), 60);
    return () => {
      window.clearInterval(id);
      elapsedBaseRef.current += performance.now() - start;
    };
  }, [paused, tick]);

  const progress = activeDuration ? Math.min(1, elapsed / activeDuration) : 0;
  const totalElapsed = Math.min(totalDuration, activeStartTime + Math.min(elapsed, activeDuration));
  return (
    <>
      <div className="fw-control-progress">
        {sceneKeys.map((key, index) => (
          <button key={key} className="fw-progress-segment" onClick={() => onJumpTo(index)} aria-label={`Jump to scene ${index + 1}`} aria-current={index === activeIndex ? 'true' : undefined}>
            <span className="fw-progress-fill" style={{ width: `${index === activeIndex ? progress * 100 : 0}%` }} />
          </button>
        ))}
      </div>
      <div className="fw-control-count">{activeIndex + 1}<span> / {sceneKeys.length}</span></div>
      <div className="fw-control-time" role="timer" aria-label={`Playback time ${formatTime(totalElapsed)} of ${formatTime(totalDuration)}`}>
        {formatTime(totalElapsed)} <span>/ {formatTime(totalDuration)}</span>
      </div>
    </>
  );
}
