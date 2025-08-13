import { motion } from 'motion/react';
import { Star, Settings, Plus } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function BeastBabe() {
  const floatingElements = [
    { icon: Star, x: "10%", y: "15%", delay: 0, color: "text-yellow-400" },
    { icon: Settings, x: "85%", y: "20%", delay: 0.5, color: "text-purple-400" },
    { icon: Plus, x: "15%", y: "75%", delay: 1, color: "text-pink-400" },
    { icon: Star, x: "80%", y: "65%", delay: 1.5, color: "text-blue-400" },
  ];

  return (
    <div className="w-[28rem] h-[700px] bg-gradient-to-br from-purple-900 via-purple-800 to-pink-900 rounded-2xl p-6 text-white shadow-2xl relative overflow-hidden">
      {/* Animated Background Elements */}
      <motion.div 
        className="absolute inset-0 opacity-20"
        animate={{ 
          background: [
            "radial-gradient(circle at 20% 50%, #8b5cf6 0%, transparent 50%)",
            "radial-gradient(circle at 80% 50%, #ec4899 0%, transparent 50%)",
            "radial-gradient(circle at 50% 80%, #3b82f6 0%, transparent 50%)",
            "radial-gradient(circle at 20% 50%, #8b5cf6 0%, transparent 50%)"
          ]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Floating Decorative Elements */}
      {floatingElements.map((element, index) => (
        <motion.div
          key={index}
          className={`absolute ${element.color}`}
          style={{ left: element.x, top: element.y }}
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 3 + index,
            repeat: Infinity,
            delay: element.delay,
            ease: "easeInOut"
          }}
        >
          <element.icon className="w-6 h-6" />
        </motion.div>
      ))}

      {/* Header */}
      <motion.div 
        className="flex items-center gap-3 mb-8 relative z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          🏆
        </motion.div>
        <h1 className="text-lg tracking-wide font-medium">BEAST BABE</h1>
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <Star className="w-5 h-5 text-yellow-400 fill-current" />
        </motion.div>
      </motion.div>

      {/* Profile Photo with Animated Border */}
      <motion.div 
        className="relative w-48 h-48 mx-auto mb-6"
        whileHover={{ scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <motion.div
          className="absolute inset-0 rounded-full"
          animate={{ 
            background: [
              "conic-gradient(from 0deg, #8b5cf6, #ec4899, #3b82f6, #8b5cf6)",
              "conic-gradient(from 120deg, #8b5cf6, #ec4899, #3b82f6, #8b5cf6)",
              "conic-gradient(from 240deg, #8b5cf6, #ec4899, #3b82f6, #8b5cf6)"
            ]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-2 rounded-full overflow-hidden bg-gray-800">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
            alt="Arjun Kalayanpur"
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>

      {/* Name and Title */}
      <motion.div 
        className="text-center mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <motion.h2 
          className="text-xl mb-1"
          whileHover={{ scale: 1.05, color: "#fbbf24" }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          ARJUN KALAYANPUR
        </motion.h2>
        <p className="text-purple-300">Group Director</p>
      </motion.div>

      {/* Description Card */}
      <motion.div 
        className="bg-purple-800/50 backdrop-blur-sm rounded-xl p-4 border border-purple-400/30"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        whileHover={{ 
          scale: 1.02,
          backgroundColor: "rgba(139, 92, 246, 0.3)",
          borderColor: "rgba(139, 92, 246, 0.6)"
        }}
      >
        <motion.p 
          className="text-sm leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          Arjun is the beast babe because everything seems to come to him by default - he's the hand-raiser, the energy, the natural leader. For our strategy and leadership calls, he takes an extra and da facto leads initiatives - he's the forward momentum.
        </motion.p>
      </motion.div>

      {/* Floating Action Elements */}
      <motion.div
        className="absolute bottom-6 right-6"
        animate={{ 
          y: [0, -10, 0],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
          <motion.div
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            ⚡
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}