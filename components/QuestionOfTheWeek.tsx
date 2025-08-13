import { motion } from 'motion/react';
import { MessageCircle, Users, ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';

export function QuestionOfTheWeek() {
  const [isHovered, setIsHovered] = useState(false);

  const questionVariants = {
    rest: { 
      scale: 1,
      rotateX: 0,
      backgroundColor: "rgba(59, 130, 246, 0.1)"
    },
    hover: { 
      scale: 1.02,
      rotateX: 5,
      backgroundColor: "rgba(59, 130, 246, 0.2)"
    }
  };

  const buttonVariants = {
    rest: { 
      scale: 1,
      boxShadow: "0 4px 20px rgba(59, 130, 246, 0.3)"
    },
    hover: { 
      scale: 1.05,
      boxShadow: "0 8px 30px rgba(59, 130, 246, 0.5)"
    },
    tap: { 
      scale: 0.98
    }
  };

  return (
    <div className="w-[28rem] h-[700px] bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 rounded-2xl p-6 text-white shadow-2xl relative overflow-hidden">
      {/* Animated Background Pattern */}
      <motion.div 
        className="absolute inset-0 opacity-10"
        animate={{ 
          backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(59, 130, 246, 0.1) 20px, rgba(59, 130, 246, 0.1) 40px)"
        }}
      />

      {/* Floating Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-blue-400 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 1, 0.3],
            scale: [1, 1.5, 1]
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Header */}
      <motion.div 
        className="flex items-center gap-3 mb-8 relative z-10"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        >
          <MessageCircle className="w-5 h-5 text-blue-400" />
        </motion.div>
        <h1 className="text-lg tracking-wide">QUESTION OF THE WEEK</h1>
      </motion.div>

      {/* Question Card */}
      <motion.div 
        className="relative mb-8"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <motion.div
          className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 backdrop-blur-sm rounded-2xl p-8 border border-yellow-400/30 relative overflow-hidden"
          variants={questionVariants}
          initial="rest"
          whileHover="hover"
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
        >
          {/* Question Mark Animation */}
          <motion.div
            className="absolute -top-2 -right-2 text-6xl text-yellow-400/20"
            animate={{ 
              rotate: isHovered ? 20 : 0,
              scale: isHovered ? 1.1 : 1
            }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            ?
          </motion.div>

          <motion.p 
            className="text-2xl text-yellow-300 italic relative z-10"
            animate={{ 
              textShadow: isHovered ? "0 0 20px rgba(251, 191, 36, 0.5)" : "0 0 0px rgba(251, 191, 36, 0)"
            }}
          >
            "is a hot dog a sandwich?"
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Discussion Section */}
      <motion.div 
        className="mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <motion.div 
          className="flex items-center gap-3 mb-4"
          whileHover={{ x: 5 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <motion.div
            animate={{ 
              color: ["#3b82f6", "#8b5cf6", "#ec4899", "#3b82f6"]
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            🚀
          </motion.div>
          <h3 className="text-lg text-blue-300">Start Team Discussion</h3>
        </motion.div>
        
        <motion.p 
          className="text-gray-300 text-sm leading-relaxed mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Create a team discussion in Slack where everyone can share their thoughts.
        </motion.p>
      </motion.div>

      {/* Action Button */}
      <motion.button
        className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 px-6 rounded-full flex items-center justify-center gap-3 relative overflow-hidden"
        variants={buttonVariants}
        initial="rest"
        whileHover="hover"
        whileTap="tap"
        onClick={() => console.log('Starting Slack discussion...')}
      >
        {/* Button Background Animation */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500"
          initial={{ x: "-100%" }}
          whileHover={{ x: "0%" }}
          transition={{ type: "tween", duration: 0.3 }}
        />
        
        <motion.div
          className="relative z-10 flex items-center gap-3"
          animate={{ 
            scale: [1, 1.05, 1]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <Users className="w-5 h-5" />
          START DISCUSSION IN SLACK
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowRight className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </motion.button>

      {/* Bottom Decorative Element */}
      <motion.div
        className="absolute bottom-6 left-6"
        animate={{ 
          rotate: [0, 180, 360],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles className="w-8 h-8 text-purple-400" />
      </motion.div>

      {/* Interactive Bubble */}
      <motion.div
        className="absolute top-1/3 right-8 w-16 h-16 bg-gradient-to-br from-blue-400/30 to-purple-500/30 rounded-full backdrop-blur-sm border border-blue-400/50"
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, 90, 180, 270, 360],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.5, backgroundColor: "rgba(59, 130, 246, 0.5)" }}
      >
        <div className="w-full h-full flex items-center justify-center text-2xl">
          💭
        </div>
      </motion.div>
    </div>
  );
}