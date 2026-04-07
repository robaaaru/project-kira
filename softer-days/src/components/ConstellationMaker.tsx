"use client";

import { useState, useRef, useEffect } from "react";

type StarOption = {
  id: string;
  name: string;
  meaning: string;
  meaningText: string;
};

const STAR_OPTIONS: StarOption[] = [
  { id: "gratitude", name: "gratitude", meaning: "someone I love", meaningText: "grateful for someone you love" },
  { id: "hope", name: "hope", meaning: "a dream I hold", meaningText: "holding onto a dream" },
  { id: "courage", name: "courage", meaning: "facing fear", meaningText: "facing your fears bravely" },
  { id: "rest", name: "rest", meaning: "letting go", meaningText: "learning to let go;)" },
  { id: "joy", name: "joy", meaning: "a small thing", meaningText: "finding joy in small things" },
  { id: "growth", name: "growth", meaning: "a hard season", meaningText: "growing through hard seasons" },
];

const COLORS = ["#E8D5F5", "#FFE4D6", "#C8DFC8", "#FDFAF6"];

export default function ConstellationMaker({ onBack }: { onBack?: () => void }) {
  const [selectedStars, setSelectedStars] = useState<string[]>([]);
  const [constellationName, setConstellationName] = useState("");
  const [isRevealed, setIsRevealed] = useState(false);
  const [starPositions, setStarPositions] = useState<{ id: string; x: number; y: number; color: string }[]>([]);
  
  const [customStars, setCustomStars] = useState<StarOption[]>([]);
  const [isAddingStar, setIsAddingStar] = useState(false);
  const [newStarName, setNewStarName] = useState("");
  const [newStarMeaning, setNewStarMeaning] = useState("");

  const containerRef = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState<string | null>(null);

  const allStars = [...STAR_OPTIONS, ...customStars];

  // Initialize positions on select
  const toggleStar = (id: string) => {
    if (selectedStars.includes(id)) {
      setSelectedStars(selectedStars.filter((s) => s !== id));
      setStarPositions(starPositions.filter((s) => s.id !== id));
    } else {
      setSelectedStars([...selectedStars, id]);
      setStarPositions([...starPositions, {
        id,
        x: Math.random() * 80 + 10, // 10% to 90%
        y: Math.random() * 80 + 10,
        color: COLORS[Math.floor(Math.random() * COLORS.length)]
      }]);
    }
  };

  const handlePointerDown = (e: React.PointerEvent, id: string) => {
    const el = (e.target as HTMLElement).closest('.star-node');
    if (el) {
      (el as HTMLElement).setPointerCapture(e.pointerId);
    }
    setDragging(id);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    
    // Calculate new position in percentages
    let newX = ((e.clientX - rect.left) / rect.width) * 100;
    let newY = ((e.clientY - rect.top) / rect.height) * 100;
    
    // clamp
    newX = Math.max(5, Math.min(newX, 95));
    newY = Math.max(5, Math.min(newY, 95));

    setStarPositions(prev => prev.map(s => s.id === dragging ? { ...s, x: newX, y: newY } : s));
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    const el = (e.target as HTMLElement).closest('.star-node');
    if (el) {
      try {
        (el as HTMLElement).releasePointerCapture(e.pointerId);
      } catch (err) {}
    }
    setDragging(null);
  };

  const renderLines = () => {
    if (starPositions.length < 2) return null;
    const lines = [];
    for (let i = 0; i < starPositions.length - 1; i++) {
      lines.push(
        <line
          key={`line-${i}`}
          x1={`${starPositions[i].x}%`}
          y1={`${starPositions[i].y}%`}
          x2={`${starPositions[i + 1].x}%`}
          y2={`${starPositions[i + 1].y}%`}
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
      );
    }
    return lines;
  };

  if (isRevealed) {
    const messages = selectedStars.map(id => allStars.find(s => s.id === id)?.meaningText).filter(Boolean);
    const joinedMessages = messages.join(", ").replace(/,([^,]*)$/, ' and $1');

    return (
      <div className="fixed inset-0 z-50 bg-[#1a1a2e] text-white flex flex-col items-center justify-center p-6 animate-fade-in sm:left-1/2 sm:-translate-x-1/2 sm:max-w-[430px] sm:w-full sm:shadow-2xl overflow-y-auto min-h-[100dvh]">
        <h2 className="text-3xl font-bold mb-8 text-center bg-gradient-to-r from-[#E8D5F5] to-[#FFE4D6] text-transparent bg-clip-text">
          {constellationName}
        </h2>
        
        <div className="relative w-full aspect-square bg-[#12122a] rounded-[32px] mb-8 shadow-[0_0_40px_rgba(232,213,245,0.1)] border border-white/10">
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {renderLines()}
          </svg>
          {starPositions.map((star) => (
            <div
              key={star.id}
              className="absolute w-3 h-3 rounded-full shadow-[0_0_15px_currentColor] -translate-x-1/2 -translate-y-1/2 animate-pulse"
              style={{ left: `${star.x}%`, top: `${star.y}%`, color: star.color, backgroundColor: star.color }}
            />
          ))}
        </div>

        <p className="text-center text-gray-300 leading-relaxed mb-12 max-w-[280px]">
          tonight you are {joinedMessages}. this is your sky, kira. you made it.
        </p>

        <button
          onClick={() => {
            setSelectedStars([]);
            setStarPositions([]);
            setConstellationName("");
            setIsRevealed(false);
          }}
          className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 transition-all text-white font-semibold backdrop-blur-sm shadow-lg mb-4 w-full max-w-[280px]"
        >
          start over 
        </button>
        {onBack && (
          <button onClick={onBack} className="text-white/50 text-sm font-medium hover:text-white pb-8">
            return Home
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-[#1a1a2e] text-white overflow-y-auto w-full sm:left-1/2 sm:-translate-x-1/2 sm:max-w-[430px] sm:w-full sm:shadow-2xl min-h-[100dvh]">
      <div className="flex flex-col h-full min-h-[100dvh] p-6 animate-fade-in">
        {onBack && (
          <button 
            onClick={onBack}
            className="self-start px-4 py-2 mt-2 mb-4 rounded-full bg-white/10 text-white text-sm font-semibold hover:bg-white/20 transition-all active:scale-95"
          >
            ← Back
          </button>
        )}

        <div className="text-center mb-6 mt-2">
          <h2 className="text-2xl font-bold mb-2">constellation maker</h2>
          <p className="text-gray-400 text-sm">pick the stars that feel like you today :3</p>
        </div>

        {/* Canvas Area */}
        <div 
          ref={containerRef}
          className="relative w-full flex-1 min-h-[50vh] bg-[#12122a] rounded-[32px] mb-6 shadow-inner border border-white/5 overflow-hidden touch-none shrink-0"
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
        >
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {renderLines()}
          </svg>
          {starPositions.map((star) => (
            <div
              key={star.id}
              className="star-node absolute w-6 h-6 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center cursor-grab active:cursor-grabbing touch-none"
              style={{ left: `${star.x}%`, top: `${star.y}%` }}
              onPointerDown={(e) => handlePointerDown(e, star.id)}
            >
              <div 
                className="w-2.5 h-2.5 rounded-full animate-pulse shadow-[0_0_12px_currentColor]"
                style={{ color: star.color, backgroundColor: star.color }}
              />
            </div>
          ))}
          {starPositions.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="text-white/20 text-sm">your sky is empty...</span>
            </div>
          )}
        </div>

        {/* Star Selection Grid */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {allStars.map((star) => {
            const isSelected = selectedStars.includes(star.id);
            return (
              <button
                key={star.id}
                onClick={() => toggleStar(star.id)}
                className={`p-3 rounded-[20px] flex flex-col items-center justify-center text-center transition-all min-h-[90px] ${
                  isSelected 
                    ? 'bg-white/15 border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.1)]' 
                    : 'bg-white/5 border-transparent opacity-60'
                } border`}
              >
                <span className="text-white font-bold text-xs mb-1">
                  {isSelected ? "✦" : "✧"} {star.name}
                </span>
                <span className="text-white/60 text-[10px] leading-tight font-medium line-clamp-2">
                  {star.meaning}
                </span>
              </button>
            )
          })}
          {!isAddingStar && (
            <button
              onClick={() => setIsAddingStar(true)}
              className="p-3 rounded-[20px] flex flex-col items-center justify-center text-center transition-all min-h-[90px] bg-white/5 border-white/10 border-dashed opacity-60 hover:opacity-100 hover:bg-white/10 border"
            >
              <span className="text-white text-xl mb-1 mt-[-4px]">+</span>
              <span className="text-white/60 text-[10px] leading-tight font-medium">
                add custom
              </span>
            </button>
          )}
        </div>

        {isAddingStar && (
          <div className="mb-6 p-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col gap-3 animate-fade-in">
            <input
              type="text"
              placeholder="Star concept (e.g. Peace)"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all font-medium"
              value={newStarName}
              onChange={(e) => setNewStarName(e.target.value)}
              maxLength={15}
            />
            <input
              type="text"
              placeholder="What it means (e.g. quiet mornings)"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all font-medium"
              value={newStarMeaning}
              onChange={(e) => setNewStarMeaning(e.target.value)}
              maxLength={35}
            />
            <div className="flex gap-2 mt-1">
              <button 
                onClick={() => setIsAddingStar(false)}
                className="flex-1 py-3 rounded-xl bg-white/5 text-white/70 text-sm font-semibold hover:bg-white/10 transition-all active:scale-95"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  if (newStarName.trim() && newStarMeaning.trim()) {
                    const id = `custom-${Date.now()}`;
                    setCustomStars([...customStars, {
                      id,
                      name: newStarName.trim(),
                      meaning: newStarMeaning.trim(),
                      meaningText: newStarMeaning.trim()
                    }]);
                    toggleStar(id);
                    setNewStarName("");
                    setNewStarMeaning("");
                    setIsAddingStar(false);
                  }
                }}
                disabled={!newStarName.trim() || !newStarMeaning.trim()}
                className="flex-1 py-3 rounded-xl bg-[#E8D5F5] text-[#1a1a2e] text-sm font-bold disabled:opacity-50 transition-all active:scale-95 shadow-sm"
              >
                Add ✦
              </button>
            </div>
          </div>
        )}

        <input
          type="text"
          placeholder="name your constellation"
          className="w-full bg-white/5 border border-white/10 rounded-full px-5 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-white/20 focus:bg-white/10 transition-all font-medium mb-6"
          value={constellationName}
          onChange={(e) => setConstellationName(e.target.value)}
        />

        <div className="mt-auto pb-4">
          <button
            onClick={() => setIsRevealed(true)}
            disabled={selectedStars.length === 0 || !constellationName.trim()}
            className="w-full py-4 rounded-full bg-[#E8D5F5] text-[#1a1a2e] font-bold text-lg disabled:opacity-50 disabled:bg-white/10 disabled:text-white/30 transition-all active:scale-95 shadow-[0_8px_20px_rgba(232,213,245,0.2)]"
          >
            reveal the stars (you're the star)
          </button>
        </div>
      </div>
    </div>
  );
}
