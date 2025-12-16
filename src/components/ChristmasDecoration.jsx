
import React from 'react';
import { motion } from 'framer-motion';

const ChristmasDecoration = () => {
  return (
    <>
      {/* Twinkling lights at top */}
      <div className="fixed top-0 left-0 right-0 h-16 pointer-events-none z-20">
        <div className="flex justify-around items-center h-full">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="w-3 h-3 rounded-full"
              style={{
                backgroundColor: ['#ff0000', '#00ff00', '#ffff00', '#0000ff', '#ff00ff'][i % 5],
                boxShadow: `0 0 10px ${['#ff0000', '#00ff00', '#ffff00', '#0000ff', '#ff00ff'][i % 5]}`
              }}
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.1
              }}
            />
          ))}
        </div>
      </div>

      {/* Ornament decorations */}
      <motion.div
        className="fixed top-10 left-10 text-6xl pointer-events-none z-5"
        animate={{
          rotate: [0, 10, -10, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        🎄
      </motion.div>

      <motion.div
        className="fixed top-20 right-20 text-4xl pointer-events-none z-5"
        animate={{
          rotate: [0, -10, 10, 0],
          y: [0, -10, 0]
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        🎁
      </motion.div>

      <motion.div
        className="fixed bottom-20 left-20 text-5xl pointer-events-none z-5"
        animate={{
          rotate: [0, 15, -15, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        ⛄
      </motion.div>

      <motion.div
        className="fixed bottom-10 right-10 text-4xl pointer-events-none z-5"
        animate={{
          rotate: [0, -15, 15, 0],
          y: [0, -15, 0]
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        🔔
      </motion.div>
    </>
  );
};

export default ChristmasDecoration;
