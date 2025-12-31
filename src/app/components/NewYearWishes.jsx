"use client";
import React, { useState, useEffect } from 'react';
import { Sparkles, Heart, Star } from 'lucide-react';

const NewYearWishes = () => {
  const [fireworks, setFireworks] = useState([]);
  const [sparkles, setSparkles] = useState([]);
  const [mouseTrail, setMouseTrail] = useState([]);

  useEffect(() => {
    const fireworkInterval = setInterval(() => {
      const newFirework = {
        id: Math.random(),
        x: Math.random() * 80 + 10,
        y: Math.random() * 40 + 10,
        color: ['#ff0844', '#2196F3', '#ffd700', '#9C27B0', '#4CAF50'][Math.floor(Math.random() * 5)]
      };
      setFireworks(prev => [...prev, newFirework]);
      setTimeout(() => {
        setFireworks(prev => prev.filter(f => f.id !== newFirework.id));
      }, 1200);
    }, 1000);

    const sparkleInterval = setInterval(() => {
      const newSparkle = {
        id: Math.random(),
        x: Math.random() * 100,
        emoji: ['✨', '💫', '⭐', '🌟', '💖', '🎊', '🎉'][Math.floor(Math.random() * 7)]
      };
      setSparkles(prev => [...prev, newSparkle]);
      setTimeout(() => {
        setSparkles(prev => prev.filter(s => s.id !== newSparkle.id));
      }, 3000);
    }, 400);

    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        const fw = {
          id: Math.random(),
          x: Math.random() * 80 + 10,
          y: Math.random() * 40 + 10,
          color: ['#ff0844', '#2196F3', '#ffd700'][Math.floor(Math.random() * 3)]
        };
        setFireworks(prev => [...prev, fw]);
        setTimeout(() => setFireworks(prev => prev.filter(f => f.id !== fw.id)), 1200);
      }, i * 200);
    }

    return () => {
      clearInterval(fireworkInterval);
      clearInterval(sparkleInterval);
    };
  }, []);

  const handleMouseMove = (e) => {
    if (Math.random() > 0.85) {
      const trail = {
        id: Math.random(),
        x: e.clientX,
        y: e.clientY
      };
      setMouseTrail(prev => [...prev, trail]);
      setTimeout(() => {
        setMouseTrail(prev => prev.filter(t => t.id !== trail.id));
      }, 800);
    }
  };

  return (
    <div 
      className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-blue-900 overflow-hidden relative"
      onMouseMove={handleMouseMove}
    >
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-yellow-400 opacity-30"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${Math.random() * 3 + 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      {fireworks.map(fw => (
        <div
          key={fw.id}
          className="fixed pointer-events-none"
          style={{ left: `${fw.x}%`, top: `${fw.y}%` }}
        >
          {[...Array(40)].map((_, i) => {
            const angle = (Math.PI * 2 * i) / 40;
            const velocity = Math.random() * 120 + 60;
            return (
              <div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full"
                style={{
                  backgroundColor: fw.color,
                  boxShadow: `0 0 15px ${fw.color}`,
                  animation: `fireworkParticle 1.2s ease-out forwards`,
                  '--tx': `${Math.cos(angle) * velocity}px`,
                  '--ty': `${Math.sin(angle) * velocity}px`
                }}
              />
            );
          })}
        </div>
      ))}

      {sparkles.map(sparkle => (
        <div
          key={sparkle.id}
          className="fixed text-2xl pointer-events-none animate-sparkleFloat"
          style={{ left: `${sparkle.x}%`, bottom: '-50px' }}
        >
          {sparkle.emoji}
        </div>
      ))}

      {mouseTrail.map(trail => (
        <div
          key={trail.id}
          className="fixed w-2 h-2 bg-yellow-400 rounded-full pointer-events-none animate-trailFade"
          style={{ 
            left: trail.x, 
            top: trail.y,
            boxShadow: '0 0 20px #ffd700'
          }}
        />
      ))}

      <div className="relative z-10 max-w-5xl mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-screen">
        <div className="text-center mb-12 animate-fadeInScale">
          <div className="text-3xl md:text-4xl font-bold text-yellow-400 tracking-widest mb-6 animate-pulse drop-shadow-[0_0_30px_rgba(255,215,0,0.8)]">
            HAPPY NEW YEAR
          </div>
          <div className="text-7xl md:text-9xl font-black bg-gradient-to-r from-red-500 via-yellow-400 via-green-500 via-blue-500 to-pink-500 bg-clip-text text-transparent animate-gradientShift bg-[length:300%_300%]">
            2026
          </div>
        </div>

        <div className="w-full max-w-3xl backdrop-blur-3xl bg-white/5 border-2 border-yellow-400/30 rounded-[40px] p-4 sm:p-8 md:p-14 shadow-[0_30px_80px_rgba(0,0,0,0.5)] animate-slideInUp relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/10 to-transparent animate-shine" />
          <div className="relative z-10 mb-12">
            <div className="flex items-center justify-center gap-2 text-yellow-400 text-2xl md:text-3xl mb-8 italic">
              <Sparkles className="w-6 h-6 animate-pulse" />
              <span className="drop-shadow-[0_0_20px_rgba(255,215,0,0.6)]">नए साल की शायरी</span>
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            
            {[
              'नया साल नई उम्मीदों का संदेश लाया है,',
              'हर दिल में खुशियों का उजाला छाया है।',
              'रंगीन हो जाए आपकी ज़िंदगी का हर पल,',
              'यही दुआ है कि ये साल आपको कामयाबी दिलाए।'
            ].map((line, index) => (
              <div
                key={index}
                className="text-white text-xl md:text-2xl text-center leading-relaxed mb-4 opacity-0 animate-fadeInLine font-serif"
                style={{ animationDelay: `${index * 0.3}s`, animationFillMode: 'forwards' }}
              >
                {line}
              </div>
            ))}
          </div>

          <div className="relative z-10 space-y-6 pt-10 border-t-2 border-yellow-400/30">
            {[
              { icon: <Star className="w-5 h-5" />, text: 'आप सभी के लिए यह साल', highlight: 'खुशियों', end: 'से भरा हो' },
              { icon: <Sparkles className="w-5 h-5" />, text: 'हर सपना सच हो, हर इच्छा पूरी हो' },
              { icon: '🎊', text: 'आपका साथ मेरे लिए सबसे', highlight: 'कीमती', end: 'है' },
              { icon: '🚀', text: 'नई ऊंचाइयां छुएं, नए मुकाम हासिल करें' },
              { icon: <Heart className="w-5 h-5 text-red-500 animate-heartBeat" />, text: 'दोस्ती हमेशा यूं ही बनी रहे, साथ हमेशा निभाते रहें' }
            ].map((wish, index) => (
              <div key={index} className="flex items-start gap-3 text-gray-200 text-lg md:text-xl text-center justify-center">
                <span className="mt-1">{wish.icon}</span>
                <p>
                  {wish.text} 
                  {wish.highlight && (
                    <span className="text-yellow-400 font-bold drop-shadow-[0_0_20px_rgba(255,215,0,0.6)]"> {wish.highlight} </span>
                  )}
                  {wish.end}
                </p>
              </div>
            ))}
          </div>

          <div className="relative z-10 mt-12 pt-8 border-t-2 border-yellow-400/20 text-center">
            <div className="text-gray-400 text-base mb-3 italic">आपके दोस्त की ओर से</div>
            <div className="text-3xl md:text-4xl font-bold text-yellow-400 drop-shadow-[0_0_30px_rgba(255,215,0,0.8)] font-serif flex items-center justify-center gap-3">
              — Sundram 
              <Heart className="w-8 h-8 text-red-500 animate-heartBeat" fill="currentColor" />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-20px) translateX(10px); }
        }
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(100px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInLine {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes shine {
          0% { transform: translateX(-100%) rotate(45deg); }
          100% { transform: translateX(200%) rotate(45deg); }
        }
        @keyframes heartBeat {
          0%, 100% { transform: scale(1); }
          25% { transform: scale(1.2); }
          50% { transform: scale(1); }
        }
        @keyframes fireworkParticle {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(var(--tx), var(--ty)) scale(0); opacity: 0; }
        }
        @keyframes sparkleFloat {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
        }
        @keyframes trailFade {
          0% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(0); }
        }
        .animate-fadeInScale {
          animation: fadeInScale 1.5s ease-out;
        }
        .animate-slideInUp {
          animation: slideInUp 1.8s ease-out;
        }
        .animate-fadeInLine {
          animation: fadeInLine 1s ease-out;
        }
        .animate-gradientShift {
          animation: gradientShift 3s ease infinite;
        }
        .animate-shine {
          animation: shine 3s infinite;
        }
        .animate-heartBeat {
          animation: heartBeat 1.5s infinite;
        }
        .animate-sparkleFloat {
          animation: sparkleFloat 3s linear forwards;
        }
        .animate-trailFade {
          animation: trailFade 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default NewYearWishes;