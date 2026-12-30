import React, { useState, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { invitationData } from './data/invitationData';
import FrontCover from './components/FrontCover';
import InvitationPage from './components/InvitationPage';
import {
  playBookOpenSound,
  startBackgroundMusic,
  setMusicMuted,
} from './utils/soundEngine';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const handleOpenStart = useCallback(() => {
    if (!isMuted) {
      playBookOpenSound(false);
      startBackgroundMusic().then((ok) => {
        if (ok) setIsMusicPlaying(true);
      });
    }
  }, [isMuted]);

  const handleOpenComplete = useCallback(() => {
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleReplay = useCallback(() => {
    setIsOpened(false);
    setReplayKey((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleToggleMusic = useCallback(() => {
    if (isMusicPlaying && !isMuted) {
      setIsMuted(true);
      setIsMusicPlaying(false);
      setMusicMuted(true);
    } else {
      setIsMuted(false);
      setMusicMuted(false);
      startBackgroundMusic().then((ok) => {
        setIsMusicPlaying(ok);
      });
    }
  }, [isMusicPlaying, isMuted]);

  return (
    <div className="app-shell">
      <AnimatePresence mode="wait">
        {!isOpened ? (
          <FrontCover
            key={`cover-${replayKey}`}
            data={invitationData}
            onOpenStart={handleOpenStart}
            onOpenComplete={handleOpenComplete}
          />
        ) : (
          <InvitationPage
            key={`invitation-${replayKey}`}
            data={invitationData}
            onReplay={handleReplay}
          />
        )}
      </AnimatePresence>

      <button
        type="button"
        className={`audio-toggle-btn ${isMusicPlaying && !isMuted ? 'audio-toggle-btn--playing' : ''}`}
        onClick={handleToggleMusic}
        aria-label={isMusicPlaying && !isMuted ? 'පසුබිම් සංගීතය නවතන්න' : 'පසුබිම් සංගීතය වාදනය කරන්න'}
        title={isMusicPlaying && !isMuted ? 'පසුබිම් සංගීතය නවතන්න' : 'පසුබිම් සංගීතය වාදනය කරන්න'}
      >
        {isMusicPlaying && !isMuted ? (
          <Volume2 size={20} strokeWidth={1.8} />
        ) : (
          <VolumeX size={20} strokeWidth={1.8} />
        )}
      </button>
    </div>
  );
}
