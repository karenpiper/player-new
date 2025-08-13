import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface SpinningRecordProps {
  albumArtwork?: string;
  fallbackImage?: string;
  albumTitle?: string;
}

export function SpinningRecord({ 
  albumArtwork, 
  fallbackImage, 
  albumTitle = "Album" 
}: SpinningRecordProps) {
  return (
    <div className="relative w-64 h-64 mx-auto mb-8">
      {/* Vinyl Record */}
      <motion.div
        className="w-full h-full rounded-full bg-gradient-to-br from-gray-900 to-black relative overflow-hidden shadow-2xl"
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        style={{
          background: 'radial-gradient(circle at center, #1a1a1a 12%, #000000 25%, #1a1a1a 38%, #000000 50%, #1a1a1a 63%, #000000 75%, #1a1a1a 88%, #000000 100%)'
        }}
      >
        {/* Vinyl grooves - more detailed for the larger size */}
        <div className="absolute inset-0 rounded-full border-2 border-gray-700 opacity-30"></div>
        <div className="absolute inset-2 rounded-full border border-gray-700 opacity-28"></div>
        <div className="absolute inset-4 rounded-full border border-gray-700 opacity-25"></div>
        <div className="absolute inset-6 rounded-full border border-gray-700 opacity-22"></div>
        <div className="absolute inset-8 rounded-full border border-gray-700 opacity-20"></div>
        <div className="absolute inset-10 rounded-full border border-gray-700 opacity-18"></div>
        <div className="absolute inset-12 rounded-full border border-gray-700 opacity-15"></div>
        <div className="absolute inset-16 rounded-full border border-gray-700 opacity-12"></div>
        <div className="absolute inset-20 rounded-full border border-gray-700 opacity-10"></div>
        <div className="absolute inset-24 rounded-full border border-gray-700 opacity-8"></div>
        
        {/* Center label with album artwork - much larger now */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full overflow-hidden border-3 border-yellow-400 bg-yellow-100 shadow-2xl">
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
            <div className="w-full h-full bg-gradient-to-br from-green-400 to-green-500 flex items-center justify-center">
              <span className="text-white text-2xl">♪</span>
            </div>
          )}
        </div>
        
        {/* Center hole */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-black border-2 border-gray-600 shadow-inner"></div>
      </motion.div>
    </div>
  );
}