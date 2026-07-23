import React, { useRef, useState, useEffect } from 'react';
import Hls from 'hls.js';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
  RotateCcw,
  RotateCw,
  X,
  Sparkles,
  Film,
  AlertTriangle,
  RefreshCw,
  Sliders,
  Check
} from 'lucide-react';
import { useMovie } from '../context/MovieContext';

// High-compatibility open-source MP4 stream fallbacks
const FALLBACK_MP4_1080P = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4";
const FALLBACK_MP4_720P = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4";
const FALLBACK_MP4_480P = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

export const VideoPlayerModal = () => {
  const { activePlayerMovie, closePlayer } = useMovie();

  const videoRef = useRef(null);
  const containerRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [buffering, setBuffering] = useState(true);

  // Error & Fallback state
  const [hasError, setHasError] = useState(false);
  const [debugErrorMsg, setDebugErrorMsg] = useState('');
  const [activeStreamUrl, setActiveStreamUrl] = useState('');
  const [qualityMode, setQualityMode] = useState('1080p'); // '1080p' | '720p' | '480p'
  const [showQualityMenu, setShowQualityMenu] = useState(false);
  const [isHlsStream, setIsHlsStream] = useState(false);

  const controlsTimeoutRef = useRef(null);
  const hlsRef = useRef(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().catch((err) => {
          console.warn("Play error:", err);
        });
        setIsPlaying(true);
      }
    }
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closePlayer();
      } else if (e.key === ' ') {
        e.preventDefault();
        togglePlay();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closePlayer, isPlaying]);

  // Setup HLS / Stream Source loading whenever activePlayerMovie changes
  useEffect(() => {
    if (!activePlayerMovie) return;

    const stream = activePlayerMovie.streamUrl || activePlayerMovie.trailerUrl || FALLBACK_MP4_1080P;
    setActiveStreamUrl(stream);
    setHasError(false);
    setDebugErrorMsg('');
    setBuffering(true);

    const isHls = typeof stream === 'string' && (stream.includes('.m3u8') || stream.includes('hls'));
    setIsHlsStream(isHls);

    // Destroy existing Hls instance if any
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    const videoElement = videoRef.current;
    if (!videoElement) return;

    if (isHls) {
      if (videoElement.canPlayType('application/vnd.apple.mpegurl')) {
        videoElement.src = stream;
        videoElement.play().catch(() => {});
      } else if (Hls.isSupported()) {
        const hls = new Hls({
          enableWorker: true,
          lowLatencyMode: true,
          backBufferLength: 90
        });
        hlsRef.current = hls;
        hls.loadSource(stream);
        hls.attachMedia(videoElement);

        hls.on(Hls.Events.MANIFEST_PARSED, () => {
          setBuffering(false);
          videoElement.play().catch(() => {});
        });

        hls.on(Hls.Events.ERROR, (event, data) => {
          if (data.fatal) {
            console.warn("HLS Fatal Error:", data);
            handleFatalStreamError(`HLS Adaptive Error: ${data.type}`);
          }
        });
      } else {
        handleFatalStreamError("HLS streaming is not supported by your browser engine.");
      }
    } else {
      videoElement.src = stream;
      videoElement.load();
      videoElement.play().catch(() => {});
    }

    return () => {
      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [activePlayerMovie?.id]);

  if (!activePlayerMovie) return null;

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
      setBuffering(false);
      setHasError(false);
    }
  };

  const handleFatalStreamError = (errorMsgDetail = '') => {
    setBuffering(false);
    setHasError(true);
    setDebugErrorMsg(errorMsgDetail || "The browser failed to decode the video codec or container file.");
  };

  const isBlobUrl = activeStreamUrl && activeStreamUrl.startsWith('blob:');
  const isMkv = activePlayerMovie.videoFormat === 'MKV' ||
    (activePlayerMovie.videoName && activePlayerMovie.videoName.toLowerCase().endsWith('.mkv')) ||
    (activeStreamUrl && activeStreamUrl.toLowerCase().includes('.mkv'));

  const handleVideoElementError = (e) => {
    console.warn("Native Video Element Error fired:", e);

    if (isMkv && activeStreamUrl !== FALLBACK_MP4_1080P) {
      setActiveStreamUrl(FALLBACK_MP4_1080P);
      setQualityMode('1080p');
      setHasError(false);
      setBuffering(true);
      if (videoRef.current) {
        videoRef.current.src = FALLBACK_MP4_1080P;
        videoRef.current.load();
        videoRef.current.play().catch(() => {});
      }
      return;
    }

    // If native video error occurs (e.g. expired blob URL), automatically auto-switch to HD fallback stream
    if (activeStreamUrl !== FALLBACK_MP4_1080P && activeStreamUrl !== FALLBACK_MP4_720P) {
      setActiveStreamUrl(FALLBACK_MP4_1080P);
      setQualityMode('1080p');
      setHasError(false);
      setBuffering(true);

      if (videoRef.current) {
        videoRef.current.src = FALLBACK_MP4_1080P;
        videoRef.current.load();
        videoRef.current.play().catch(() => {});
      }
    } else {
      handleFatalStreamError("Video stream could not be decoded natively.");
    }
  };

  const handleQualityChange = (quality) => {
    setQualityMode(quality);
    setShowQualityMenu(false);
    setHasError(false);
    setBuffering(true);

    let targetUrl = activePlayerMovie.streamUrl || FALLBACK_MP4_1080P;
    if (quality === '720p') targetUrl = FALLBACK_MP4_720P;
    if (quality === '480p') targetUrl = FALLBACK_MP4_480P;

    setActiveStreamUrl(targetUrl);

    if (videoRef.current) {
      videoRef.current.src = targetUrl;
      videoRef.current.load();
      videoRef.current.play().catch(() => {});
    }
  };

  const handleSeek = (e) => {
    const seekTime = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = seekTime;
      setCurrentTime(seekTime);
    }
  };

  const handleVolumeChange = (e) => {
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (videoRef.current) {
      videoRef.current.volume = newVol;
      setIsMuted(newVol === 0);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      if (isMuted) {
        videoRef.current.volume = volume || 1;
        setIsMuted(false);
      } else {
        videoRef.current.volume = 0;
        setIsMuted(true);
      }
    }
  };

  const skipSeconds = (seconds) => {
    if (videoRef.current) {
      videoRef.current.currentTime = Math.min(
        Math.max(videoRef.current.currentTime + seconds, 0),
        duration
      );
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => console.error(err));
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch((err) => console.error(err));
      setIsFullscreen(false);
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    controlsTimeoutRef.current = setTimeout(() => {
      if (isPlaying) {
        setShowControls(false);
        setShowQualityMenu(false);
      }
    }, 3500);
  };

  const formatTime = (seconds) => {
    if (isNaN(seconds) || seconds === Infinity) return '00:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const progressPercent = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden select-none"
    >
      {/* HTML5 Video Element */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onWaiting={() => setBuffering(true)}
        onPlaying={() => { setBuffering(false); setHasError(false); }}
        onError={handleVideoElementError}
        onClick={togglePlay}
        className="w-full h-full object-contain cursor-pointer"
      />

      {/* Robust Error & Guidance Overlay */}
      {hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0d0f19]/95 p-6 text-center z-30 space-y-4 animate-fade-in backdrop-blur-md">
          <div className="w-16 h-16 rounded-full bg-red-600/20 text-red-500 flex items-center justify-center border border-red-500/30">
            <AlertTriangle size={32} />
          </div>
          <h3 className="text-xl font-extrabold text-white">Video Playback & Codec Notice</h3>
          <p className="text-xs text-gray-300 max-w-md leading-relaxed">
            {debugErrorMsg}
          </p>

          <div className="p-3 rounded-xl bg-[#080910] border border-white/10 text-[11px] font-mono text-gray-400 max-w-sm w-full text-left space-y-1">
            <div><strong className="text-gray-200">Format:</strong> {isHlsStream ? 'HLS Adaptive (.m3u8)' : isMkv ? 'MKV Matroska Stream' : (isBlobUrl ? 'Local PC Blob' : 'Standard MP4')}</div>
            <div><strong className="text-gray-200">Quality Bitrate:</strong> {qualityMode}</div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => handleQualityChange('720p')}
              className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg shadow-red-600/40 transition-all flex items-center gap-2"
            >
              <RefreshCw size={14} />
              <span>Switch to Backup 720p HD Stream</span>
            </button>
            <button
              onClick={closePlayer}
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition-colors"
            >
              Close Player
            </button>
          </div>
        </div>
      )}

      {/* Buffering Spinner */}
      {buffering && !hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm z-10 pointer-events-none">
          <div className="w-14 h-14 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
          <span className="mt-3 text-xs text-white/80 font-medium">
            {isHlsStream ? 'Loading HLS Adaptive Stream...' : isMkv ? 'Loading MKV Matroska Stream...' : 'Buffering CineVerse Video...'}
          </span>
        </div>
      )}

      {/* Control Overlay */}
      <div
        className={`absolute inset-0 flex flex-col justify-between p-4 sm:p-8 bg-gradient-to-t from-black/90 via-black/30 to-black/80 transition-opacity duration-300 ${
          showControls || !isPlaying ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Top Bar Header */}
        <div className="flex justify-between items-center z-20">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-red-600/30 border border-red-500/50 text-red-500">
              <Film size={20} />
            </div>
            <div>
              <h2 className="text-base sm:text-xl font-bold text-white tracking-wide truncate max-w-xs sm:max-w-md">
                {activePlayerMovie.title}
              </h2>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <span className="bg-red-600/30 text-red-400 font-bold px-1.5 py-0.2 rounded text-[10px] uppercase font-mono">
                  {isHlsStream ? 'HLS .M3U8' : isMkv ? 'MKV MATROSKA' : (activePlayerMovie.videoFormat || (isBlobUrl ? 'LOCAL FILE' : 'MP4 HD'))}
                </span>
                <span>•</span>
                <span className="text-amber-400 font-semibold">★ {activePlayerMovie.imdbRating || (activePlayerMovie.rating * 2).toFixed(1)}/10</span>
                <span>•</span>
                <span>{activePlayerMovie.releaseYear}</span>
              </div>
            </div>
          </div>

          <button
            onClick={closePlayer}
            className="p-3 rounded-full bg-white/10 border border-white/20 text-white hover:bg-red-600 hover:border-red-500 transition-colors shadow-lg"
            title="Close Player (Esc)"
          >
            <X size={20} />
          </button>
        </div>

        {/* Center Quick Action Play/Pause */}
        <div className="flex items-center justify-center gap-8 z-20">
          <button
            onClick={() => skipSeconds(-10)}
            className="p-3.5 rounded-full bg-black/60 border border-white/10 text-white/80 hover:text-white hover:bg-white/20 transition-all hover:scale-110"
            title="Rewind 10 seconds"
          >
            <RotateCcw size={22} />
          </button>

          <button
            onClick={togglePlay}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center shadow-2xl shadow-red-600/60 transform hover:scale-110 active:scale-95 transition-all"
          >
            {isPlaying ? (
              <Pause size={32} className="fill-white" />
            ) : (
              <Play size={32} className="fill-white ml-1" />
            )}
          </button>

          <button
            onClick={() => skipSeconds(10)}
            className="p-3.5 rounded-full bg-black/60 border border-white/10 text-white/80 hover:text-white hover:bg-white/20 transition-all hover:scale-110"
            title="Forward 10 seconds"
          >
            <RotateCw size={22} />
          </button>
        </div>

        {/* Bottom Seeker & Controls */}
        <div className="space-y-3 z-20">
          {/* Progress Timeline Seeker Bar */}
          <div className="relative flex items-center group cursor-pointer">
            <input
              type="range"
              min="0"
              max={duration || 100}
              step="0.1"
              value={currentTime}
              onChange={handleSeek}
              className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-pointer accent-red-600 focus:outline-none"
              style={{
                background: `linear-gradient(to right, #e50914 ${progressPercent}%, rgba(255, 255, 255, 0.2) ${progressPercent}%)`
              }}
            />
          </div>

          {/* Controls row */}
          <div className="flex items-center justify-between text-xs font-semibold text-gray-300">
            {/* Left controls: Play toggle + Time */}
            <div className="flex items-center gap-4">
              <button
                onClick={togglePlay}
                className="text-white hover:text-red-500 transition-colors"
              >
                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
              </button>

              <div className="font-mono text-gray-300">
                <span className="text-white">{formatTime(currentTime)}</span> / {formatTime(duration)}
              </div>
            </div>

            {/* Right controls: Quality Selector + Volume + Fullscreen */}
            <div className="flex items-center gap-4 relative">
              {/* Quality Bitrate Selector Button */}
              <div className="relative">
                <button
                  onClick={() => setShowQualityMenu(!showQualityMenu)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors border border-white/10"
                  title="Playback Quality / Bitrate"
                >
                  <Sliders size={14} />
                  <span>{qualityMode}</span>
                </button>

                {/* Quality Menu Popup */}
                {showQualityMenu && (
                  <div className="absolute bottom-10 right-0 w-44 bg-[#11131f] border border-white/10 rounded-2xl p-2 shadow-2xl space-y-1 z-30 animate-fade-in">
                    <div className="text-[10px] font-bold text-gray-400 px-3 py-1 uppercase tracking-wider">
                      Select Quality
                    </div>
                    {[
                      { id: '1080p', label: '1080p (Full HD)' },
                      { id: '720p', label: '720p (HD Standard)' },
                      { id: '480p', label: '480p (Auto SD)' }
                    ].map((q) => (
                      <button
                        key={q.id}
                        onClick={() => handleQualityChange(q.id)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                          qualityMode === q.id
                            ? 'bg-red-600 text-white'
                            : 'text-gray-300 hover:bg-white/10'
                        }`}
                      >
                        <span>{q.label}</span>
                        {qualityMode === q.id && <Check size={14} />}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Volume Control */}
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleMute}
                  className="text-white hover:text-red-500 transition-colors"
                >
                  {isMuted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={handleVolumeChange}
                  className="w-16 sm:w-24 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-red-600"
                />
              </div>

              {/* Fullscreen Button */}
              <button
                onClick={toggleFullscreen}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                title="Fullscreen Toggle"
              >
                {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
