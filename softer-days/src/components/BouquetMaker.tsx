'use client';

import React, { useState, useRef, useEffect } from 'react';

type FlowerId = 'cherry' | 'sunflower' | 'eucalyptus' | 'tulip' | 'daisy' | 'lotus' | 'rose' | 'lavender' | 'mint';

interface FlowerDef {
  id: FlowerId;
  name: string;
  meaning: string;
  color: string;
}

const FLOWERS: FlowerDef[] = [
  { id: 'cherry', name: 'Cherry', meaning: 'gentle with herself', color: '#FFA6C9' },
  { id: 'sunflower', name: 'Sunflower', meaning: 'choosing to face the light', color: '#FFD700' },
  { id: 'eucalyptus', name: 'Eucalyptus', meaning: 'finding her calm', color: '#8FBC8F' },
  { id: 'tulip', name: 'Tulip', meaning: 'allowed to bloom slowly', color: '#FF69B4' },
  { id: 'daisy', name: 'Daisy', meaning: 'finding joy in small things', color: '#FFFFFF' },
  { id: 'lotus', name: 'Lotus', meaning: 'rising from hard places', color: '#DDA0DD' },
  { id: 'rose', name: 'Rose', meaning: 'deserving of love', color: '#FF6347' },
  { id: 'lavender', name: 'Lavender', meaning: 'learning to rest', color: '#9370DB' },
  { id: 'mint', name: 'Mint', meaning: 'refreshing her spirit', color: '#98FB98' },
];

const FlowerSvg = ({ id, className = "w-12 h-12" }: { id: FlowerId, className?: string }) => {
  // Gentle, soft SVGs for each flower
  switch (id) {
    case 'cherry':
      return (
        <svg viewBox="0 0 100 100" className={className} fill="#FFA6C9" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 20 C60 0, 80 0, 85 20 C90 40, 70 50, 50 50 C30 50, 10 40, 15 20 C20 0, 40 0, 50 20 Z" />
          <path d="M85 20 C100 30, 100 50, 85 65 C70 80, 60 60, 50 50 C60 60, 70 80, 85 65 Z" transform="rotate(72 50 50)" />
          <path d="M85 20 C100 30, 100 50, 85 65 C70 80, 60 60, 50 50 C60 60, 70 80, 85 65 Z" transform="rotate(144 50 50)" />
          <path d="M85 20 C100 30, 100 50, 85 65 C70 80, 60 60, 50 50 C60 60, 70 80, 85 65 Z" transform="rotate(216 50 50)" />
          <path d="M85 20 C100 30, 100 50, 85 65 C70 80, 60 60, 50 50 C60 60, 70 80, 85 65 Z" transform="rotate(288 50 50)" />
          <circle cx="50" cy="50" r="8" fill="#FFC0CB" />
        </svg>
      );
    case 'sunflower':
      return (
        <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
          {[...Array(12)].map((_, i) => (
            <ellipse key={i} cx="50" cy="20" rx="6" ry="18" fill="#FFD700" transform={`rotate(${i * 30} 50 50)`} />
          ))}
          <circle cx="50" cy="50" r="18" fill="#8B4513" />
        </svg>
      );
    case 'eucalyptus':
      return (
        <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
          <path d="M50 90 L50 10" stroke="#556B2F" strokeWidth="4" />
          {[20, 40, 60, 80].map((y, i) => (
            <React.Fragment key={i}>
              <ellipse cx="35" cy={y} rx="12" ry="8" fill="#8FBC8F" transform={`rotate(-15 35 ${y})`} />
              <ellipse cx="65" cy={y - 5} rx="12" ry="8" fill="#8FBC8F" transform={`rotate(15 65 ${y - 5})`} />
            </React.Fragment>
          ))}
        </svg>
      );
    case 'tulip':
      return (
        <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
          <path d="M50 90 L50 40" stroke="#7CB342" strokeWidth="4" />
          <path d="M50 40 C60 90, 80 50, 80 50 C80 20, 50 20, 50 20 C50 20, 20 20, 20 50 C20 50, 40 90, 50 40 Z" fill="#FF69B4" />
          <path d="M50 50 Q 80 90 90 60 Q 70 80 50 50" fill="#7CB342" />
        </svg>
      );
    case 'daisy':
      return (
        <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
          {[...Array(16)].map((_, i) => (
            <ellipse key={i} cx="50" cy="22" rx="4" ry="16" fill="#FFFFFF" stroke="#EEEEEE" strokeWidth="1" transform={`rotate(${i * 22.5} 50 50)`} />
          ))}
          <circle cx="50" cy="50" r="12" fill="#FFD700" />
        </svg>
      );
    case 'lotus':
      return (
        <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
          <path d="M50 80 Q 20 80 10 50 Q 30 50 50 80" fill="#DDA0DD" />
          <path d="M50 80 Q 80 80 90 50 Q 70 50 50 80" fill="#DDA0DD" />
          <path d="M50 80 Q 30 70 30 30 Q 50 50 50 80" fill="#EE82EE" />
          <path d="M50 80 Q 70 70 70 30 Q 50 50 50 80" fill="#EE82EE" />
          <path d="M50 80 Q 40 60 50 20 Q 60 60 50 80" fill="#FFC0CB" />
        </svg>
      );
    case 'rose':
      return (
        <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="30" fill="#FF6347" />
          <path d="M50 20 A30 30 0 0 1 80 50 A30 30 0 0 1 50 80 A25 25 0 0 1 25 50 A20 20 0 0 1 50 30 A15 15 0 0 1 65 50 A10 10 0 0 1 50 60" fill="none" stroke="#DC143C" strokeWidth="4" />
        </svg>
      );
    case 'lavender':
      return (
        <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
          <path d="M50 90 L50 20" stroke="#556B2F" strokeWidth="3" />
          {[...Array(10)].map((_, i) => (
            <React.Fragment key={i}>
              <ellipse cx="44" cy={30 + i * 5} rx="6" ry="3" fill="#9370DB" transform={`rotate(-30 44 ${30 + i * 5})`} />
              <ellipse cx="56" cy={32 + i * 5} rx="6" ry="3" fill="#9370DB" transform={`rotate(30 56 ${32 + i * 5})`} />
            </React.Fragment>
          ))}
        </svg>
      );
    case 'mint':
      return (
        <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
          <path d="M50 90 C 20 90, 10 50, 50 10 C 90 50, 80 90, 50 90 Z" fill="#98FB98" />
          <path d="M50 90 L50 10" stroke="#3CB371" strokeWidth="2" />
          <path d="M50 70 L30 50" stroke="#3CB371" strokeWidth="2" />
          <path d="M50 50 L70 30" stroke="#3CB371" strokeWidth="2" />
          <path d="M50 30 L30 20" stroke="#3CB371" strokeWidth="2" />
        </svg>
      );
  }
};

export default function BouquetMaker() {
  interface PlacedFlower {
    uid: string;
    id: FlowerId;
    offsetX: number;
  }

  const [placedFlowers, setPlacedFlowers] = useState<PlacedFlower[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  // Drag state for new or existing flowers
  const [draggingFlower, setDraggingFlower] = useState<{ id: FlowerId, uid?: string } | null>(null);
  const [dragPos, setDragPos] = useState({ x: 0, y: 0 });
  const [isHoveringDropZone, setIsHoveringDropZone] = useState(false);
  const dropZoneRef = useRef<HTMLDivElement>(null);

  const addFlower = (id: FlowerId, offsetX: number) => {
    setPlacedFlowers(prev => [
      ...prev,
      { uid: Math.random().toString(36).substr(2, 9), id, offsetX }
    ]);
  };

  const removeFlower = (uid: string) => {
    setPlacedFlowers(prev => prev.filter(f => f.uid !== uid));
  };

  const updateFlowerPosition = (uid: string, offsetX: number) => {
    setPlacedFlowers(prev => prev.map(f => f.uid === uid ? { ...f, offsetX } : f));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>, id: FlowerId, uid?: string) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.stopPropagation();
    e.currentTarget.releasePointerCapture(e.pointerId);
    Object.assign(document.body.style, { userSelect: 'none', overflow: 'hidden' });
    setDraggingFlower({ id, uid });
    setDragPos({ x: e.clientX, y: e.clientY });
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!draggingFlower) return;
    // Don't e.preventDefault() so touch-pan-x can let the tray scroll natively
    const touch = e.touches[0];
    setDragPos({ x: touch.clientX, y: touch.clientY });

    if (dropZoneRef.current) {
      const rect = dropZoneRef.current.getBoundingClientRect();
      const isOver = (
        touch.clientX >= rect.left - 20 && touch.clientX <= rect.right + 20 &&
        touch.clientY >= rect.top - 20 && touch.clientY <= rect.bottom + 20
      );
      setIsHoveringDropZone(isOver);
    }
  };

  const handleTouchEnd = (e: TouchEvent) => {
    if (!draggingFlower) return;
    document.body.style.userSelect = '';
    document.body.style.touchAction = '';
    document.body.style.overflow = '';

    if (dropZoneRef.current) {
      const rect = dropZoneRef.current.getBoundingClientRect();
      const clientX = e.changedTouches[0]?.clientX || dragPos.x;
      const clientY = e.changedTouches[0]?.clientY || dragPos.y;
      
      const isOver = (
        clientX >= rect.left - 20 && clientX <= rect.right + 20 &&
        clientY >= rect.top - 20 && clientY <= rect.bottom + 20
      );
      
      if (isOver) {
        const dropCenterX = rect.left + rect.width / 2;
        let offsetX = clientX - dropCenterX;
        offsetX = Math.max(-100, Math.min(100, offsetX));

        if (draggingFlower.uid) updateFlowerPosition(draggingFlower.uid, offsetX);
        else addFlower(draggingFlower.id, offsetX);
      } else if (draggingFlower.uid) {
        removeFlower(draggingFlower.uid);
      }
    }
    setDraggingFlower(null);
    setIsHoveringDropZone(false);
  };


  const handlePointerMove = (e: PointerEvent) => {
    if (!draggingFlower) return;
    setDragPos({ x: e.clientX, y: e.clientY });

    // Check if over drop zone
    if (dropZoneRef.current) {
      const rect = dropZoneRef.current.getBoundingClientRect();
      const isOver = (
        e.clientX >= rect.left - 20 && e.clientX <= rect.right + 20 &&
        e.clientY >= rect.top - 20 && e.clientY <= rect.bottom + 20
      );
      setIsHoveringDropZone(isOver);
    }
  };

  const handlePointerUp = (e: PointerEvent) => {
    if (!draggingFlower) return;
    document.body.style.userSelect = '';
    document.body.style.touchAction = '';
    document.body.style.overflow = '';

    if (dropZoneRef.current) {
      const rect = dropZoneRef.current.getBoundingClientRect();
      const isOver = (
        e.clientX >= rect.left - 20 && e.clientX <= rect.right + 20 &&
        e.clientY >= rect.top - 20 && e.clientY <= rect.bottom + 20
      );
      
      if (isOver) {
        // Calculate offset X relative to center of drop zone
        const dropCenterX = rect.left + rect.width / 2;
        let offsetX = e.clientX - dropCenterX;
        // Clamp offset slightly to keep them in wrap
        offsetX = Math.max(-100, Math.min(100, offsetX));

        if (draggingFlower.uid) {
          // Existing flower moved
          updateFlowerPosition(draggingFlower.uid, offsetX);
        } else {
          // New flower added
          addFlower(draggingFlower.id, offsetX);
        }
      } else if (draggingFlower.uid) {
        // If dragged out of drop zone, remove it (optional behavior, but nice)
        removeFlower(draggingFlower.uid);
      }
    }
    setDraggingFlower(null);
    setIsHoveringDropZone(false);
  };

  useEffect(() => {
    if (draggingFlower) {
      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('pointerup', handlePointerUp);
      window.addEventListener('pointercancel', handlePointerUp);
      window.addEventListener('touchmove', handleTouchMove, { passive: false });
      window.addEventListener('touchend', handleTouchEnd);
      window.addEventListener('touchcancel', handleTouchEnd);
    }
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
    };
  }, [draggingFlower, dragPos.x, dragPos.y]);

  const totalCount = placedFlowers.length;

  const selectedCounts = placedFlowers.reduce((acc, f) => {
    acc[f.id] = (acc[f.id] || 0) + 1;
    return acc;
  }, {} as Record<FlowerId, number>);

  if (isComplete) {
    return (
      <div className="min-h-screen bg-[#FDFAF6] text-[#4A4A4A] flex flex-col items-center justify-center p-6 font-sans transition-opacity duration-1000 ease-in-out">
        <div className="w-full max-w-[430px] flex flex-col items-center animate-fade-in-up">
          <div className="relative w-64 h-64 mb-8 flex items-center justify-center bg-gradient-to-b from-[#E8D5F5] to-[#ffe8de] rounded-full shadow-[0_10px_40px_rgba(232,213,245,0.6)]">
             {placedFlowers.map((flower, index) => {
               const angle = (index / placedFlowers.length) * Math.PI * 2;
               const radius = placedFlowers.length === 1 ? 0 : 35;
               const x = Math.cos(angle) * radius;
               const y = Math.sin(angle) * radius;
               return (
                 <div 
                   key={flower.uid} 
                   className="absolute transition-all duration-700 ease-in-out drop-shadow-md"
                   style={{ transform: `translate(${x}px, ${y}px) scale(1.5)` }}
                 >
                   <FlowerSvg id={flower.id} className="w-16 h-16" />
                 </div>
               );
             })}
          </div>

          <p className="text-xl font-medium text-center mb-6 leading-relaxed px-4 text-[#5D576B]">
            today kira is... <br />
            <span className="text-[#88709A]">
              {Array.from(new Set(placedFlowers.map(f => f.id))).map(id => {
                const meaning = FLOWERS.find(f => f.id === id)?.meaning || '';
                return meaning.replace('I am ', '').replace('I ', '');
              }).join(', ')}.
            </span>
          </p>

          <button 
            onClick={() => { setPlacedFlowers([]); setIsComplete(false); }}
            className="mt-8 px-6 py-3 rounded-full bg-[#C8DFC8] text-[#3D5A3D] font-medium tracking-wide shadow-sm hover:shadow-md transition-shadow focus:outline-none"
          >
            Start over 🌿
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFAF6] flex flex-col items-center relative select-none overflow-hidden">
      <div className="w-full max-w-[430px] h-[100dvh] flex flex-col relative pb-[150px]">
        <header className="pt-8 pb-2 px-6 text-center shrink-0">
          <h1 className="text-2xl font-bold text-[#5D576B] mb-1 tracking-wide font-sans">take them home, kira</h1>
          <p className="text-[#8A8496] text-xs">even if im not by your side na, i hope this keeps you on adoring flowers</p>
        </header>

        {/* Center: Bouquet Wrap (Drop Zone) */}
        <main 
          ref={dropZoneRef}
          className={`flex-grow relative flex flex-col items-center justify-center transition-all duration-300 z-10 mx-6 my-2 rounded-[2rem] border-2 border-dashed ${
            isHoveringDropZone 
              ? 'bg-[#E8D5F5]/40 border-[#DDA0DD] shadow-inner' 
              : 'border-transparent'
          }`}
        >
          <div className="relative w-full h-[320px] flex justify-center items-end bottom-10 touch-none">
            {totalCount === 0 && (
              <span className="absolute top-1/4 text-sm text-[#D1CDD8]/70 italic z-0 animate-pulse text-center w-full">drop flowers <br/>here...</span>
            )}

            {/* The Flowers Fan */}
            <div className="absolute bottom-[90px] flex justify-center items-end" style={{ width: 0, height: 0 }}>
              {placedFlowers.map((flower, idx) => {
                // Map offsetX to an angle and yOffset for a natural fanning effect
                const normalizedOffset = Math.max(-100, Math.min(100, flower.offsetX));
                const angle = (normalizedOffset / 100) * 50; // max 50 degrees tilt
                const yOffset = -Math.cos(angle * Math.PI / 180) * 30 + 30;

                return (
                  <div 
                    key={flower.uid} 
                    onPointerDown={(e) => handlePointerDown(e, flower.id, flower.uid)}
                    onTouchStart={(e) => handlePointerDown(e as unknown as React.PointerEvent<HTMLDivElement>, flower.id, flower.uid)}
                    className="absolute animate-fade-in-up cursor-grab active:cursor-grabbing drop-shadow-[0_4px_8px_rgba(0,0,0,0.15)] group transition-all duration-100 hover:scale-105"
                    style={{
                      transform: `translate(${flower.offsetX}px, ${yOffset}px) rotate(${angle}deg)`,
                      zIndex: draggingFlower?.uid === flower.uid ? 50 : 10 + idx,
                      opacity: draggingFlower?.uid === flower.uid ? 0.3 : 1
                    }}
                  >
                    <div 
                      onClick={(e) => { e.stopPropagation(); removeFlower(flower.uid); }}
                      className="absolute -top-2 -right-2 bg-white/90 text-red-500 rounded-full w-6 h-6 flex flex-col items-center justify-center text-[16px] font-bold shadow-md opacity-0 group-hover:opacity-100 transition-opacity z-20 pb-[2px] cursor-pointer"
                      title="Remove"
                    >
                      ×
                    </div>
                    <FlowerSvg id={flower.id} className="w-20 h-20 pointer-events-none" />
                  </div>
                );
              })}
            </div>

            {/* The Paper Wrap Foreground */}
            <div className="absolute bottom-[-10px] pointer-events-none z-20">
              <svg viewBox="0 0 100 120" className="w-[160px] drop-shadow-[0_8px_20px_rgba(0,0,0,0.08)]" xmlns="http://www.w3.org/2000/svg">
                <polygon points="20,20 80,20 50,40" fill="#C4B399" opacity="0.3" />
                <polygon points="15,20 85,20 60,110 40,110" fill="#EAD5C9" />
                <polygon points="-5,10 50,110 40,110" fill="#D4C4AB" />
                <polygon points="105,10 50,110 60,110" fill="#C4B399" />
                <path d="M35,65 Q50,70 50,65 Q50,70 65,65" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M50,65 L38,85 M50,65 L62,85" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
            
            <div className="absolute -bottom-6 w-full flex justify-center z-30">
              {totalCount > 0 && <span className="font-medium bg-[#F0E6F7] text-[#88709A] px-3 py-1 rounded-full text-xs shadow-sm">{totalCount} flowers</span>}
            </div>
          </div>
          
          <div className="absolute bottom-4 w-[85%]">
            <button
              onClick={() => setIsComplete(true)}
              disabled={totalCount === 0}
              className={`w-full py-3.5 rounded-full font-bold text-base transition-all duration-300 ${
                totalCount > 0
                  ? 'bg-[#FFE4D6] text-[#A67B66] hover:bg-[#FFD6C2] shadow-[0_4px_15px_rgba(255,228,214,0.6)] active:scale-95'
                  : 'bg-[#F2EDF5] text-[#D1CDD8] cursor-not-allowed opacity-70'
              }`}
            >
              Complete my bouquet 🌸
            </button>
          </div>
        </main>

        {/* Bottom: Flower Selection Tray */}
        <div className="absolute bottom-0 w-full bg-white/95 backdrop-blur-md border-t border-[#F0E6F7] rounded-t-[2rem] pt-4 pb-8 shadow-[0_-15px_40px_rgba(232,213,245,0.4)] z-40">
          <div className="flex overflow-x-auto space-x-3 px-6 pb-2 no-scrollbar touch-pan-x touch-pan-y">
            {FLOWERS.map((flower) => {
              const count = selectedCounts[flower.id] || 0;
              return (
                <div
                  key={flower.id}
                  onPointerDown={(e) => handlePointerDown(e, flower.id)}        
                  onTouchStart={(e) => handlePointerDown(e as unknown as React.PointerEvent<HTMLDivElement>, flower.id)}  
                  className="shrink-0 relative flex flex-col items-center justify-center p-3 w-[72px] rounded-2xl bg-[#FDFAF6] shadow-[0_4px_12px_rgba(0,0,0,0.04)] cursor-grab active:cursor-grabbing border border-transparent hover:border-[#E8D5F5] transition-colors touch-pan-x"
                >
                  {count > 0 && (
                    <div className="absolute -top-2 -right-2 bg-white text-[#88709A] text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full shadow-sm border border-[#E8D5F5] z-10">
                      {count}
                    </div>
                  )}
                  <FlowerSvg id={flower.id} className="w-10 h-10 mb-2 drop-shadow-sm pointer-events-none" />
                  <span className="text-[9px] font-bold text-[#5D576B] text-center leading-tight pointer-events-none tracking-tight">
                    {flower.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dragging clone */}
      {draggingFlower && (
        <div 
          className="fixed pointer-events-none z-50 drop-shadow-2xl scale-125 transition-transform"
          style={{
            left: dragPos.x,
            top: dragPos.y,
            transform: 'translate(-50%, -50%) rotate(-10deg)',
          }}
        >
          <FlowerSvg id={draggingFlower.id} className="w-14 h-14" />
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fade-in { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
        @keyframes fade-in-up { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-in { animation: fade-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .animate-fade-in-up { animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
    </div>
  );
}
