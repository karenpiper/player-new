import { Music, Play, ExternalLink, Volume2, Pause, SkipBack, SkipForward } from 'lucide-react';
import { SpinningRecord } from './SpinningRecord';
import { motion } from 'motion/react';
import { useState } from 'react';

export function PlaylistModule() {
  const [isPlaying, setIsPlaying] = useState(false);

  const artists = [
    "Frank Ocean", "Baby Keem", "Kendrick Lamar",
    "Tyler, The Creator", "Travis Scott", "Kacy Hill",
    "Future", "Lil Baby", "Lil Yachty", "Mike WiLL Made-It",
    "Ski Mask The Slump God", "Gunna", "Young Thug",
    "Lil Uzi Vert", "Eminem", "Playboi Carti", "Pharrell Williams",
    "21 Savage", "Denzel Curry", "Cordae"
  ];

  // Dummy album artwork - using Unsplash for a music album cover
  const albumArtwork = "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop";
  
  // Fallback to submitter photo if no album artwork
  const submitterPhoto = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face";

  const handlePlay = () => {
    setIsPlaying(!isPlaying);
    console.log('Playing playlist...');
  };

  const handleSkipBack = () => {
    console.log('Skip back...');
  };

  const handleSkipForward = () => {
    console.log('Skip forward...');
  };

  const handleSpotifyLink = () => {
    window.open('https://open.spotify.com/playlist/example', '_blank');
  };

  // Enhanced sound wave bars data with more variety - increased count for full width
  const soundBars = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    baseHeight: Math.random() * 70 + 15,
    delay: i * 0.02,
    speed: 0.5 + Math.random() * 1.0
  }));

  return (
    <div className="w-[28rem] h-[450px] bg-card dark border border-border rounded-2xl p-4 text-card-foreground shadow-2xl relative overflow-hidden" style={{
      background: 'linear-gradient(135deg, #052e16 0%, #064e3b 50%, #065f46 100%)'
    }}>
      {/* Animated Background Waves */}
      <motion.div 
        className="absolute inset-0 opacity-20"
        animate={{ 
          background: [
            "radial-gradient(circle at 30% 20%, hsl(var(--chart-2)) 0%, transparent 50%)",
            "radial-gradient(circle at 70% 80%, hsl(var(--chart-2) / 0.8) 0%, transparent 50%)",
            "radial-gradient(circle at 20% 60%, hsl(var(--chart-2) / 0.6) 0%, transparent 50%)",
            "radial-gradient(circle at 30% 20%, hsl(var(--chart-2)) 0%, transparent 50%)"
          ]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Musical Note Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-chart-2/30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            fontSize: `${10 + Math.random() * 6}px`
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 180, 360],
            opacity: [0.3, 1, 0.3]
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut"
          }}
        >
          ♪
        </motion.div>
      ))}

      {/* Header */}
      <motion.div 
        className="flex items-center gap-3 mb-3 relative z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 10, -10, 0]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Music className="w-4 h-4 text-chart-2" />
        </motion.div>
        <h1 className="text-base tracking-wide font-medium text-white">THIS WEEK SOUNDS LIKE</h1>
        
        {/* Volume Indicator */}
        <motion.div
          className="ml-auto"
          animate={{ 
            scale: isPlaying ? [1, 1.2, 1] : 1
          }}
          transition={{ duration: 0.5, repeat: isPlaying ? Infinity : 0 }}
        >
          <Volume2 className={`w-4 h-4 ${isPlaying ? 'text-chart-2' : 'text-muted-foreground'}`} />
        </motion.div>
      </motion.div>

      {/* Central Album Cover with Spinning Record */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 200 }}
      >
        <SpinningRecord 
          albumArtwork={albumArtwork}
          fallbackImage={submitterPhoto}
          albumTitle="AN ACTUAL GOOD PLAYLIST"
          creatorPhoto={submitterPhoto}
          playlistName="AN ACTUAL GOOD PLAYLIST"
        />
      </motion.div>

      {/* Playlist Title */}
      <motion.div 
        className="text-center mb-2 relative"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <motion.h2 
          className="text-lg mb-1 font-medium text-white"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          AN ACTUAL GOOD PLAYLIST
        </motion.h2>
        <p className="text-emerald-300 text-sm">by Karen Piper</p>
      </motion.div>

      {/* Current Track Info */}
      <motion.div 
        className="text-center mb-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <motion.p 
          className="text-xs mb-1 text-emerald-200"
          animate={{ 
            opacity: isPlaying ? [0.7, 1, 0.7] : 1
          }}
          transition={{ duration: 2, repeat: isPlaying ? Infinity : 0 }}
        >
          Now Playing: "EARL" - Earl Sweatshirt
        </motion.p>
      </motion.div>

      {/* All Controls on One Line */}
      <motion.div 
        className="flex items-center justify-center gap-3 mb-2"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        {/* Skip Back Button */}
        <motion.button 
          onClick={handleSkipBack}
          className="w-10 h-10 bg-emerald-800/50 hover:bg-emerald-700/50 transition-colors duration-200 text-white rounded-full flex items-center justify-center shadow-lg"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <SkipBack className="w-4 h-4" fill="currentColor" />
        </motion.button>

        {/* Play/Pause Button - larger and central */}
        <motion.button 
          onClick={handlePlay}
          className={`w-12 h-12 ${isPlaying ? 'bg-chart-2/90' : 'bg-chart-2'} hover:bg-chart-2/80 transition-colors duration-200 text-white rounded-full flex items-center justify-center shadow-lg relative overflow-hidden`}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Pulsing background when playing */}
          {isPlaying && (
            <motion.div
              className="absolute inset-0 bg-chart-2/60 rounded-full"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3] 
              }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          )}
          
          <motion.div
            className="relative z-10 flex items-center justify-center"
            animate={{ rotate: isPlaying ? [0, 5, -5, 0] : 0 }}
            transition={{ duration: 0.5, repeat: isPlaying ? Infinity : 0 }}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" fill="currentColor" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" fill="currentColor" />
            )}
          </motion.div>
        </motion.button>

        {/* Skip Forward Button */}
        <motion.button 
          onClick={handleSkipForward}
          className="w-10 h-10 bg-emerald-800/50 hover:bg-emerald-700/50 transition-colors duration-200 text-white rounded-full flex items-center justify-center shadow-lg"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <SkipForward className="w-4 h-4" fill="currentColor" />
        </motion.button>

        {/* Separator */}
        <div className="w-px h-8 bg-emerald-600/50 mx-2"></div>

        {/* Spotify Link Button - compact version */}
        <motion.button 
          onClick={handleSpotifyLink}
          className="bg-emerald-800 hover:bg-emerald-700 transition-colors duration-200 text-white py-2 px-4 rounded-full flex items-center gap-2 shadow-lg relative overflow-hidden font-medium text-sm"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className="absolute inset-0 bg-chart-2"
            initial={{ x: "-100%" }}
            whileHover={{ x: "0%" }}
            transition={{ type: "tween", duration: 0.3 }}
          />
          
          <div className="relative z-10 flex items-center gap-2">
            <motion.div 
              className="w-4 h-4 bg-chart-2 rounded-full flex items-center justify-center"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              <div className="w-2.5 h-2.5 bg-emerald-950 rounded-full relative">
                <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 border border-chart-2 rounded-full"></div>
                <div className="absolute top-0.5 left-0.5 w-0.5 h-0.5 border border-chart-2 rounded-full"></div>
              </div>
            </motion.div>
            SPOTIFY
            <motion.div
              animate={{ x: [0, 2, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ExternalLink className="w-3 h-3" />
            </motion.div>
          </div>
        </motion.button>
      </motion.div>

      {/* Enhanced Sound Wave Visualizer - Constrained between controls and track info */}
      <motion.div 
        className="flex items-end justify-center gap-0.5 h-8 mb-2 px-2 w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        {soundBars.map((bar) => (
          <motion.div
            key={bar.id}
            className="bg-gradient-to-t from-chart-2/60 via-chart-2/80 to-chart-2 rounded-sm flex-1 min-w-[2px] max-w-[6px]"
            animate={{
              height: isPlaying 
                ? [
                    `${Math.min(bar.baseHeight * 0.3, 24)}px`,
                    `${Math.min(bar.baseHeight * 1.4, 28)}px`,
                    `${Math.min(bar.baseHeight * 0.5, 20)}px`,
                    `${Math.min(bar.baseHeight * 1.1, 26)}px`,
                    `${Math.min(bar.baseHeight * 0.7, 22)}px`,
                    `${Math.min(bar.baseHeight * 1.3, 27)}px`,
                    `${Math.min(bar.baseHeight * 0.4, 18)}px`
                  ]
                : `${Math.min(bar.baseHeight * 0.3, 12)}px`,
              opacity: isPlaying ? [0.5, 1, 0.7, 0.9, 0.8, 1, 0.6] : 0.4,
              scaleY: isPlaying ? [1, 1.2, 0.8, 1.1, 0.9, 1.15, 0.85] : 1
            }}
            transition={{
              duration: bar.speed,
              repeat: isPlaying ? Infinity : 0,
              ease: "easeInOut",
              delay: bar.delay
            }}
          />
        ))}
      </motion.div>

      {/* Track Info */}
      <motion.div 
        className="text-center mb-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.2 }}
      >
        <motion.p 
          className="text-emerald-300 text-xs"
          animate={{ 
            textShadow: ["0 0 5px hsl(var(--chart-2) / 0.5)", "0 0 20px hsl(var(--chart-2) / 0.8)", "0 0 5px hsl(var(--chart-2) / 0.5)"]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          20 tracks | 73:48
        </motion.p>
      </motion.div>

      {/* Artists List - Centered */}
      <motion.div 
        className="text-emerald-200 text-xs leading-tight text-center px-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.4 }}
      >
        <motion.p
          className="break-words"
          animate={{ 
            opacity: [0.8, 1, 0.8]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {artists.slice(0, 10).join(', ')}
          <br />
          {artists.slice(10).join(', ')}
        </motion.p>
      </motion.div>

      {/* Floating Music Symbol */}
      <motion.div
        className="absolute bottom-3 right-3"
        animate={{ 
          y: [0, -10, 0],
          rotate: [0, 15, -15, 0]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-8 h-8 bg-gradient-to-r from-chart-2 to-emerald-400 rounded-full flex items-center justify-center shadow-lg">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            🎵
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}