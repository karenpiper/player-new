import { Music, Play, ExternalLink, Volume2, Heart, Pause } from 'lucide-react';
import { SpinningRecord } from './SpinningRecord';
import { motion } from 'motion/react';
import { useState } from 'react';

export function PlaylistModule() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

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

  const handleSpotifyLink = () => {
    window.open('https://open.spotify.com/playlist/example', '_blank');
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  // Sound wave bars data - heights will animate based on play state
  const soundBars = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    baseHeight: Math.random() * 60 + 20,
    delay: i * 0.1
  }));

  return (
    <div className="w-[28rem] h-[700px] bg-gradient-to-br from-green-900 via-emerald-800 to-green-900 rounded-2xl p-6 text-white shadow-2xl relative overflow-hidden">
      {/* Animated Background Waves */}
      <motion.div 
        className="absolute inset-0 opacity-20"
        animate={{ 
          background: [
            "radial-gradient(circle at 30% 20%, #10b981 0%, transparent 50%)",
            "radial-gradient(circle at 70% 80%, #059669 0%, transparent 50%)",
            "radial-gradient(circle at 20% 60%, #047857 0%, transparent 50%)",
            "radial-gradient(circle at 30% 20%, #10b981 0%, transparent 50%)"
          ]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Musical Note Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-green-400/30"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            fontSize: `${12 + Math.random() * 8}px`
          }}
          animate={{
            y: [0, -40, 0],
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
        className="flex items-center gap-3 mb-6 relative z-10"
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
          <Music className="w-5 h-5 text-green-400" />
        </motion.div>
        <h1 className="text-lg tracking-wide">THIS WEEK SOUNDS LIKE</h1>
        
        {/* Volume Indicator */}
        <motion.div
          className="ml-auto"
          animate={{ 
            scale: isPlaying ? [1, 1.2, 1] : 1
          }}
          transition={{ duration: 0.5, repeat: isPlaying ? Infinity : 0 }}
        >
          <Volume2 className={`w-5 h-5 ${isPlaying ? 'text-green-400' : 'text-gray-500'}`} />
        </motion.div>
      </motion.div>

      {/* Central Spinning Record with Large Album Artwork */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 200 }}
      >
        <SpinningRecord 
          albumArtwork={albumArtwork}
          fallbackImage={submitterPhoto}
          albumTitle="AN ACTUAL GOOD PLAYLIST"
        />
      </motion.div>

      {/* Playlist Title */}
      <motion.div 
        className="text-center mb-4 relative"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <motion.h2 
          className="text-xl mb-1"
          whileHover={{ scale: 1.05, color: "#10b981" }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          AN ACTUAL GOOD PLAYLIST
        </motion.h2>
        <p className="text-green-300">by Karen Piper</p>
        
        {/* Like Button */}
        <motion.button
          className="absolute -right-2 top-0"
          onClick={handleLike}
          whileTap={{ scale: 0.8 }}
          animate={{ 
            scale: isLiked ? [1, 1.3, 1] : 1
          }}
          transition={{ duration: 0.3 }}
        >
          <Heart 
            className={`w-6 h-6 ${isLiked ? 'text-red-500 fill-current' : 'text-gray-400'}`} 
          />
        </motion.button>
      </motion.div>

      {/* Current Track Info */}
      <motion.div 
        className="text-center mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <motion.p 
          className="text-green-200 text-sm mb-1"
          animate={{ 
            opacity: isPlaying ? [0.7, 1, 0.7] : 1
          }}
          transition={{ duration: 2, repeat: isPlaying ? Infinity : 0 }}
        >
          Now Playing: "EARL" - Earl Sweatshirt
        </motion.p>
      </motion.div>

      {/* Action Buttons */}
      <motion.div 
        className="flex gap-3 mb-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        {/* Play/Pause Button */}
        <motion.button 
          onClick={handlePlay}
          className={`flex-1 ${isPlaying ? 'bg-green-600' : 'bg-green-500'} hover:bg-green-600 transition-colors duration-200 text-white py-3 px-6 rounded-full flex items-center justify-center gap-2 shadow-lg relative overflow-hidden`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {/* Pulsing background when playing */}
          {isPlaying && (
            <motion.div
              className="absolute inset-0 bg-green-400"
              animate={{ opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          )}
          
          <motion.div
            className="relative z-10 flex items-center gap-2"
            animate={{ rotate: isPlaying ? [0, 5, -5, 0] : 0 }}
            transition={{ duration: 0.5, repeat: isPlaying ? Infinity : 0 }}
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" fill="currentColor" />
            ) : (
              <Play className="w-5 h-5" fill="currentColor" />
            )}
            {isPlaying ? 'PAUSE' : 'PLAY'}
          </motion.div>
        </motion.button>

        {/* Spotify Button */}
        <motion.button 
          onClick={handleSpotifyLink}
          className="flex-1 bg-gray-700 hover:bg-gray-600 transition-colors duration-200 text-white py-3 px-6 rounded-full flex items-center justify-center gap-2 shadow-lg relative overflow-hidden"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className="absolute inset-0 bg-green-500"
            initial={{ x: "-100%" }}
            whileHover={{ x: "0%" }}
            transition={{ type: "tween", duration: 0.3 }}
          />
          
          <div className="relative z-10 flex items-center gap-2">
            <motion.div 
              className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            >
              <div className="w-3 h-3 bg-black rounded-full relative">
                <div className="absolute top-0.5 left-0.5 w-2 h-2 border-2 border-green-500 rounded-full"></div>
                <div className="absolute top-1 left-1 w-1 h-1 border border-green-500 rounded-full"></div>
              </div>
            </motion.div>
            SPOTIFY
            <motion.div
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ExternalLink className="w-4 h-4" />
            </motion.div>
          </div>
        </motion.button>
      </motion.div>

      {/* Sound Wave Visualizer */}
      <motion.div 
        className="flex items-end justify-center gap-1 h-16 mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        {soundBars.map((bar) => (
          <motion.div
            key={bar.id}
            className="bg-gradient-to-t from-green-600 to-green-400 rounded-sm"
            style={{ width: '8px' }}
            animate={{
              height: isPlaying 
                ? [
                    `${bar.baseHeight * 0.3}px`,
                    `${bar.baseHeight}px`,
                    `${bar.baseHeight * 0.6}px`,
                    `${bar.baseHeight * 0.9}px`,
                    `${bar.baseHeight * 0.4}px`
                  ]
                : `${bar.baseHeight * 0.3}px`,
              opacity: isPlaying ? [0.6, 1, 0.8, 1, 0.7] : 0.4
            }}
            transition={{
              duration: 0.8 + bar.delay,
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
          className="text-green-300 text-sm"
          animate={{ 
            textShadow: ["0 0 5px rgba(16, 185, 129, 0.5)", "0 0 20px rgba(16, 185, 129, 0.8)", "0 0 5px rgba(16, 185, 129, 0.5)"]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          20 tracks | 73:48
        </motion.p>
      </motion.div>

      {/* Artists List */}
      <motion.div 
        className="text-gray-300 text-xs leading-relaxed overflow-hidden relative"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.4 }}
      >
        <motion.div
          animate={{ x: [0, -10, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          {artists.join(', ')}
        </motion.div>
      </motion.div>

      {/* Floating Music Symbol */}
      <motion.div
        className="absolute bottom-6 right-6"
        animate={{ 
          y: [0, -15, 0],
          rotate: [0, 20, -20, 0]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center shadow-lg">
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