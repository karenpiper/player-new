import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface SpinningRecordProps {
  albumArtwork?: string;
  fallbackImage?: string;
  albumTitle?: string;
  creatorPhoto?: string;
  playlistName?: string;
}

export function SpinningRecord({ 
  albumArtwork, 
  fallbackImage, 
  albumTitle = "Album",
  creatorPhoto,
  playlistName
}: SpinningRecordProps) {
  return (
    <div className="relative w-80 h-40 mx-auto mb-3">
      <svg width="320" height="160" viewBox="0 0 320 160" className="w-full h-full">
        {/* Spinning Vinyl Record - moved 20px right */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "220px 80px" }}
        >
          {/* Main vinyl record circle */}
          <circle 
            cx="220" 
            cy="80" 
            r="70" 
            fill="url(#vinylGradient)"
            stroke="#065f46"
            strokeWidth="1"
          />
          
          {/* Vinyl grooves */}
          <circle cx="220" cy="80" r="65" fill="none" stroke="#047857" strokeWidth="0.5" opacity="0.3" />
          <circle cx="220" cy="80" r="60" fill="none" stroke="#047857" strokeWidth="0.5" opacity="0.3" />
          <circle cx="220" cy="80" r="55" fill="none" stroke="#047857" strokeWidth="0.5" opacity="0.3" />
          <circle cx="220" cy="80" r="50" fill="none" stroke="#047857" strokeWidth="0.5" opacity="0.3" />
          <circle cx="220" cy="80" r="45" fill="none" stroke="#047857" strokeWidth="0.5" opacity="0.3" />
          <circle cx="220" cy="80" r="40" fill="none" stroke="#047857" strokeWidth="0.5" opacity="0.3" />
          <circle cx="220" cy="80" r="35" fill="none" stroke="#047857" strokeWidth="0.5" opacity="0.3" />
          
          {/* Center label with white background */}
          <circle 
            cx="220" 
            cy="80" 
            r="24" 
            fill="white"
            stroke="#10b981"
            strokeWidth="2"
          />
          
          {/* Center hole */}
          <circle 
            cx="220" 
            cy="80" 
            r="4" 
            fill="#111827"
            stroke="#065f46"
            strokeWidth="0.5"
          />
          
          {/* Creator photo on center label - makes spinning obvious */}
          {creatorPhoto && (
            <defs>
              <pattern id="creatorPhotoPattern" x="0" y="0" width="1" height="1" patternContentUnits="objectBoundingBox">
                <image href={creatorPhoto} x="0" y="0" width="1" height="1" preserveAspectRatio="xMidYMid slice"/>
              </pattern>
              <clipPath id="centerClip">
                <circle cx="220" cy="80" r="20" />
              </clipPath>
            </defs>
          )}
          
          {creatorPhoto ? (
            <circle 
              cx="220" 
              cy="80" 
              r="20" 
              fill="url(#creatorPhotoPattern)"
              clipPath="url(#centerClip)"
            />
          ) : (
            <>
              {/* Playlist name text on white background - makes spinning obvious */}
              <text 
                x="220" 
                y="75" 
                textAnchor="middle" 
                fill="#065f46" 
                fontSize="7"
                fontFamily="Arial, sans-serif"
                fontWeight="bold"
              >
                {playlistName ? playlistName.split(' ').slice(0, 2).join(' ') : 'GOOD'}
              </text>
              <text 
                x="220" 
                y="87" 
                textAnchor="middle" 
                fill="#065f46" 
                fontSize="7"
                fontFamily="Arial, sans-serif"
                fontWeight="bold"
              >
                {playlistName ? playlistName.split(' ').slice(2).join(' ') : 'PLAYLIST'}
              </text>
            </>
          )}
        </motion.g>

        {/* Gradients for vinyl record */}
        <defs>
          <radialGradient id="vinylGradient" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0%" stopColor="#1f2937" />
            <stop offset="25%" stopColor="#111827" />
            <stop offset="50%" stopColor="#1f2937" />
            <stop offset="75%" stopColor="#111827" />
            <stop offset="100%" stopColor="#1f2937" />
          </radialGradient>
          


          <linearGradient id="albumShine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(255,255,255,0)" />
            <stop offset="50%" stopColor="rgba(255,255,255,0.3)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </linearGradient>
        </defs>
      </svg>

      {/* Album Cover - moved 20px further left to reduce overlap */}
      <motion.div
        className="absolute top-1/2 left-7 transform -translate-y-1/2 w-40 h-40 rounded-lg overflow-hidden shadow-2xl border-2 border-emerald-500 bg-emerald-900 z-10"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3, type: "spring", stiffness: 200 }}
        whileHover={{ 
          scale: 1.05,
          rotateY: 5,
          rotateX: 3
        }}
      >
        {/* Album cover glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/20 to-transparent rounded-lg"></div>
        
        {albumArtwork ? (
          <ImageWithFallback 
            src={albumArtwork}
            alt={albumTitle}
            className="w-full h-full object-cover"
          />
        ) : fallbackImage ? (
          <ImageWithFallback 
            src={fallbackImage}
            alt="Playlist Creator"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-emerald-500 to-emerald-400 flex items-center justify-center">
            <span className="text-white text-2xl">♪</span>
          </div>
        )}

        {/* Album cover shine effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent"
          animate={{ 
            x: ["-100%", "100%"],
            opacity: [0, 1, 0]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            repeatDelay: 2,
            ease: "easeInOut"
          }}
        />

        {/* Corner reflection */}
        <div className="absolute top-1 left-1 w-4 h-4 bg-white/30 rounded-full blur-sm"></div>
      </motion.div>
    </div>
  );
}