"use client";

import { useState, useEffect } from "react";
import BouquetMaker from "@/components/BouquetMaker";
import RunningVegetables from "@/components/RunningVegetables";
import ConstellationMaker from "@/components/ConstellationMaker";
import { collection, addDoc, getDocs, query, orderBy, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";


export default function Home() {
  const [activeTab, setActiveTab] = useState("Home");
  const [breathingText, setBreathingText] = useState("Breathe in");
  const [isBreathingStarted, setIsBreathingStarted] = useState(false);
  
  // Freedom wall
  const [journalEntry, setJournalEntry] = useState("");
  const [isReleasing, setIsReleasing] = useState(false);
  
  // Affirmations
  const [affirmations, setAffirmations] = useState<string[]>(["looking for letters..."]);
  const [affIndex, setAffIndex] = useState(0);
  const [rotAngle, setRotAngle] = useState(0);

  // Fetch letters/affirmations from Firestore
  useEffect(() => {
    const fetchAffirmations = async () => {
      if (typeof window !== "undefined" && !navigator.onLine) {
        setAffirmations(["oops.. need mo ng internet pu"]);
        return;
      }

      try {
        // Order by creation time to keep them from start to end
        const q = query(collection(db, "affirmations"), orderBy("createdAt", "asc"));
        const snapshot = await getDocs(q);
        const fetched = snapshot.docs.map(doc => doc.data().text);
        
        // If you have added affirmations in Firestore, replace the default ones
        if (fetched.length > 0) {
          setAffirmations(fetched);
        } else {
          setAffirmations(["no letters found yet..."]);
        }
      } catch (error) {
        console.error("Error fetching affirmations from Firebase:", error);
        setAffirmations(["oops.. need mo ng internet pu"]);
      }
    };
    
    fetchAffirmations();
  }, []);

  // Breathing Animation Text cycle
  useEffect(() => {
    if (activeTab !== "Breathing" || !isBreathingStarted) return;
          const cycle = () => {
      setBreathingText("Breathe in");
      setTimeout(() => setBreathingText("Hold"), 4000);
      setTimeout(() => setBreathingText("Breathe out"), 8000);
    };
    cycle();
    const interval = setInterval(cycle, 14000); // 14s total
    return () => clearInterval(interval);
  }, [activeTab, isBreathingStarted]);

  const handleRelease = async () => {
    if (!journalEntry.trim()) return;

    if (typeof window !== "undefined" && !navigator.onLine) {
      alert("oops.. need mo ng internet pu");
      return;
    }

    setIsReleasing(true);
    
    try {
      const entryText = journalEntry.trim();
      await addDoc(collection(db, "freedom_wall"), {
        text: entryText,
        createdAt: serverTimestamp()
      });
    } catch (e) {
      console.error("Error adding to Freedom Wall:", e);
    }

    setTimeout(() => {
      setJournalEntry("");
      setIsReleasing(false);
    }, 2500); // Wait for fade-out animation
  };

  const nextAffirmation = () => {
    setRotAngle(Math.random() * 6 - 3); // -3deg to 3deg
    setAffIndex((prev) => (prev + 1) % affirmations.length);
  };

  return (
    <div className="flex flex-col h-full animate-fade-in mb-5">
      {/* Back button for non-Home views */}
      {activeTab !== "Home" && (
        <div className="relative z-50 mb-8 mt-2">
          <button 
            onClick={() => {
              setActiveTab("Home");
              if (activeTab === "Breathing") setIsBreathingStarted(false);
            }}
            className="px-4 py-2 rounded-full bg-[#E8D5F5]/60 text-[#4a4a4a] text-sm font-semibold hover:bg-[#E8D5F5] transition-all active:scale-95 shadow-sm"
          >
            ← Back
          </button>
        </div>
      )}

      {/* --- HOME VIEW --- */}
      {activeTab === "Home" && (
        <div className="flex-1 flex flex-col pt-4 pb-6 relative z-0">
          <FloatingFlowers />
          
          {/* Hero Greeting Section */}
          <div className="relative overflow-hidden bg-gradient-to-br from-[#FFE4D6]/80 via-[#E8D5F5]/70 to-[#FFB3C1]/50 rounded-[28px] p-8 mb-10 text-center border-2 border-white/60 shadow-[0_8px_32px_-12px_rgba(255,179,193,0.5)] backdrop-blur-md">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-10 -mt-10 mix-blend-overlay"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#FFB3C1]/20 rounded-full blur-xl -ml-8 -mb-8"></div>
            <h1 className="relative text-3xl font-bold text-[#4a4a4a] tracking-tight mb-2">
              to my dearest,
            </h1>
            <p className="relative text-xs text-[#4a4a4a]/60 mb-1 font-medium">and to my little one</p>
          </div>

          {/* Invitation Text */}
          <p className="text-center text-[#4a4a4a]/60 mb-8 text-sm leading-relaxed">
            choose what you need right now and take your time, kirarie ;)
          </p>

          {/* 2x2 Cards Grid + Video */}
          <div className="grid grid-cols-2 gap-3 flex-1">
            <NavCard 
              title="stay calm, kira. everything will be just fine" 
              bg="bg-gradient-to-br from-[#C8DFC8] to-[#B5D4B5]" 
              onClick={() => setActiveTab("Breathing")} 
            />
            <NavCard 
              title="whisper to the wind?" 
              bg="bg-gradient-to-br from-[#FFE4D6] to-[#FFDECB]" 
              onClick={() => setActiveTab("Freedom")} 
            />
            <NavCard 
              title="would love u to hear" 
              bg="bg-gradient-to-br from-[#E8D5F5] to-[#D9C8E8]" 
              onClick={() => {
                setAffIndex(0); // Start from the beginning
                setActiveTab("Affirmations");
              }} 
            />
            <NavCard 
              title="when things get rough" 
              bg="bg-gradient-to-br from-[#e2f0fb] to-[#d4e8f8]" 
              onClick={() => setActiveTab("Help")} 
            />
            <NavCard 
              title="build your bouquet" 
              bg="bg-gradient-to-br from-[#FDFAF6] to-[#F0E6F7]" 
              onClick={() => setActiveTab("Bouquet")} 
            />
            <NavCard 
              title="your night sky" 
              bg="bg-gradient-to-br from-[#1a1a2e] to-[#2a2a4b]"
              textColor="text-white"
              onClick={() => setActiveTab("Constellation")} 
            />
            <div className="col-span-2">
              <button
                onClick={() => setActiveTab("Video")}
                className="w-full bg-gradient-to-br from-[#FFB3C1]/40 to-[#E8D5F5]/40 p-6 rounded-[24px] shadow-md hover:shadow-lg transition-all active:scale-95 flex flex-col items-center justify-center min-h-[100px] border border-white/20"
              >
                <span className="text-sm font-bold text-[#4a4a4a]/90 text-center">some veggies, perhaps?</span>
                <span className="text-xs text-[#4a4a4a]/60 font-medium mt-1">you&apos;ll love it</span>
              </button>
            </div>
          </div>

          <RunningVegetables />

          {/* Bottom P.S. Message */}
          <div className="mt-8 text-center pb-4">
            <p className="text-sm font-bold text-[#4a4a4a]/80 tracking-wide inline-block bg-white/40 px-6 py-2 rounded-full shadow-sm backdrop-blur-md border border-white/60">
              p.s i love you <span className="text-[#FFA8B9] drop-shadow-sm">♡</span>
            </p>
          </div>
        </div>
      )}

      {/* --- BREATHING ROOM --- */}
      {activeTab === "Breathing" && (
        <div className="flex-1 flex flex-col items-center text-center pt-8">
          <div className="mb-12">
            <h2 className="text-2xl font-bold mb-2">hinga muna, oki?</h2>
            <p className="text-gray-500 text-sm">wish i could pat ur head</p>
          </div>
          
          {!isBreathingStarted ? (
            <div className="flex-1 flex items-center justify-center w-full">
              <button
                onClick={() => setIsBreathingStarted(true)}
                className="px-8 py-4 rounded-full bg-[#C8DFC8] shadow-[rgba(200,223,200,0.6)_0_8px_16px] text-lg font-bold text-[#3e5245] transition-transform active:scale-95 hover:bg-[#b5d4b5]"
              >
                Start breathing
              </button>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center w-full gap-16 mt-12 mb-5">
              <div className="relative w-48 h-48 flex items-center justify-center">
                {/* Animating Circle */}
                <div 
                  style={{ animationDuration: '14s' }}
                  className="absolute w-full h-full rounded-full bg-gradient-to-tr from-[#E8D5F5] to-[#FFE4D6] shadow-[0_0_40px_rgba(232,213,245,0.6)] animate-breathe"
                />
                <span className="relative text-xl font-bold text-[#4a4a4a]/80 z-10 transition-opacity duration-1000">
                  {breathingText}
                </span>
              </div>
              <button
                onClick={() => setIsBreathingStarted(false)}
                className="px-6 py-2 rounded-full bg-gray-300/50 text-sm font-semibold text-gray-600 transition-transform active:scale-95 hover:bg-gray-300/70 mt-8"
              >
                Stop and reset
              </button>
            </div>
          )}
        </div>
      )}

      {/* --- FREEDOM WALL --- */}
      {activeTab === "Freedom" && (
        <div className="flex-1 flex flex-col">
          <h2 className="text-2xl font-bold mb-6">the wind will hear your sorrows, they will guide you onto a path</h2>
          
          <div className="relative flex-1 flex flex-col mt-4">
            <textarea
              className={`w-full flex-1 min-h-[300px] bg-[#FFE4D6]/40 text-[#4a4a4a] rounded-[24px] p-6 text-lg focus:outline-none focus:ring-4 focus:ring-[#FFE4D6] resize-none transition-all placeholder:text-[#4a4a4a]/40 shadow-inner ${isReleasing ? 'animate-fade-out pointer-events-none' : ''}`}
              placeholder="lungkot, galit, or miss mo aq (jk), just type it here"
              maxLength={500}
              value={journalEntry}
              onChange={(e) => setJournalEntry(e.target.value)}
              disabled={isReleasing}
            />
            {!isReleasing && (
              <div className="text-right text-xs text-gray-400 mt-2 mr-2">
                {journalEntry.length}/500
              </div>
            )}
            
            {isReleasing && (
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-[#6bb088] font-bold text-lg animate-fade-in delay-200">
                  you&apos;re heard, kira
                </p>
              </div>
            )}
            
            <button 
              onClick={handleRelease}
              disabled={isReleasing || !journalEntry.trim()}
              className="mt-6 w-full py-4 rounded-full bg-[#C8DFC8] border-none shadow-[rgba(200,223,200,0.4)_0_8px_16px] text-lg font-bold text-[#3e5245] disabled:opacity-50 transition-transform active:scale-95"
            >
              off you go
            </button>
          </div>
        </div>
      )}

      {/* --- GENTLE AFFIRMATIONS --- */}
      {activeTab === "Affirmations" && (
        <div className="flex-1 flex flex-col items-center justify-center">
          <h2 className="text-2xl font-bold mb-10 w-full text-center">because you deserve to know</h2>
          
          <div 
            style={{ transform: `rotate(${rotAngle}deg)` }}
            className="w-full bg-[#E8D5F5]/60 min-h-[250px] rounded-[32px] p-8 flex items-center justify-center text-center shadow-[rgba(232,213,245,0.6)_0_12px_32px] transition-transform duration-500"
          >
            <p className="text-2xl font-semibold leading-relaxed text-[#453755]">
              {affirmations[affIndex]}
            </p>
          </div>
          
          <button 
            onClick={nextAffirmation}
            className="mt-12 px-8 py-4 rounded-full bg-[#FFE4D6] shadow-[rgba(255,228,214,0.6)_0_8px_16px] text-lg font-bold text-[#5c4639] transition-transform active:scale-95 hover:bg-[#ffdecb]"
          >
            weh, di nga... isa pa nga
          </button>
        </div>
      )}

      {/* --- REACH OUT --- */}
      {activeTab === "Help" && (
        <div className="flex-1 flex flex-col pb-8">
          <h2 className="text-2xl font-bold mb-4">i hope you never find yourself using these</h2>
          <p className="text-gray-600 mb-8 leading-relaxed">
            reaching out is one of the bravest things you can do.
          </p>
          
          <div className="space-y-4">
            <HelpCard 
              title="roji"
              detail="09392888084"
            />
            <HelpCard 
              title="emergency help hotline"
              detail="09190571553"
            />
          </div>
          
          <p className="text-xs text-center text-gray-400 mt-auto pt-10">
           you can always rely on me, one text/phone call away
          </p>
        </div>
      )}

      {/* --- BOUQUET MAKER --- */}
      {activeTab === "Bouquet" && (
        <div className="flex-1 flex flex-col mt-[-1.5rem]">
          <BouquetMaker />
        </div>
      )}

      {/* --- CONSTELLATION MAKER --- */}
      {activeTab === "Constellation" && (
        <ConstellationMaker onBack={() => setActiveTab("Home")} />
      )}

      {/* --- VIDEO SECTION --- */}
      {activeTab === "Video" && (
        <div className="flex-1 flex flex-col">
          <h2 className="text-2xl font-bold mb-4">i hope this helps a lot, bebe</h2>
          
          <div className="relative w-full bg-[#4a4a4a]/10 rounded-[20px] overflow-hidden shadow-md mb-6">
            <div style={{ paddingBottom: '56.25%' }} className="relative w-full">
              <iframe
                style={{ position: 'absolute', top: 0, left: 0 }}
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/PunVHiOxUEk?si=9MP8uDjcmSltcjvR"
                title="Softer Days 1"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>

          <div className="relative w-full bg-[#4a4a4a]/10 rounded-[20px] overflow-hidden shadow-md mb-4">
            <div style={{ paddingBottom: '56.25%' }} className="relative w-full">
              <iframe
                style={{ position: 'absolute', top: 0, left: 0 }}
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/SSgHXYeoRqA?si=AllND4bdJONHV0lh"
                title="Softer Days 2"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>

          <div className="relative w-full bg-[#4a4a4a]/10 rounded-[20px] overflow-hidden shadow-md mb-4">
            <div style={{ paddingBottom: '56.25%' }} className="relative w-full">
              <iframe
                style={{ position: 'absolute', top: 0, left: 0 }}
                width="100%"
                height="100%"
                src="https://www.youtube.com/embed/H8wt59nnmaE"
                title="Softer Days 3"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

// Reusable UI Components
function NavCard({ title, subtitle, bg, textColor = "text-[#4a4a4a]", onClick }: { title: string, subtitle?: string, bg: string, textColor?: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`${bg} p-5 rounded-[24px] shadow-md hover:shadow-lg transition-all active:scale-95 flex flex-col items-center justify-center min-h-[120px] border border-white/20`}
    >
      <span className={`text-sm font-bold ${textColor} opacity-90 text-center leading-relaxed mb-1 px-1`}>{title}</span>
      {subtitle && <span className={`text-xs ${textColor} opacity-60 font-medium`}>{subtitle}</span>}
    </button>
  );
}

function HelpCard({ label, title, detail }: { label?: string, title: string, detail: string }) {
  const isPhone = /^[0-9-]+$/.test(detail.replace(/\s/g, ''));
  const href = detail.includes("org") ? `https://${detail}` : (isPhone ? `tel:${detail}` : '#');
  
  return (
    <a href={href} target="_blank" rel="noreferrer" className="block w-full bg-[#e8eff5] p-5 rounded-[24px] flex items-center gap-4 transition-transform active:scale-[0.98]">
      {label && <span className="inline-block px-3 py-1 bg-[#C8DFC8] rounded-full text-sm font-semibold text-[#374151]">{label}</span>}
      <div>
        <h3 className="font-bold text-gray-800 text-left">{title}</h3>
        <p className="text-gray-600 text-left">{detail}</p>
      </div>
    </a>
  );
}

function FloatingFlowers() {
  const flowers = [
    // Top section
    { icon: "🌸", top: "1%", left: "-2%", size: "text-4xl", rotate: "rotate-12", opacity: "opacity-60" },
    { icon: "🌷", top: "4%", left: "70%", size: "text-4xl", rotate: "-rotate-12", opacity: "opacity-50" },
    { icon: "🌻", top: "8%", left: "15%", size: "text-3xl", rotate: "rotate-45", opacity: "opacity-40" },
    { icon: "🌼", top: "5%", left: "40%", size: "text-lg", rotate: "-rotate-45", opacity: "opacity-40" },
    { icon: "🌺", top: "12%", left: "-8%", size: "text-5xl", rotate: "rotate-6", opacity: "opacity-30" },
    { icon: "🌸", top: "15%", left: "80%", size: "text-2xl", rotate: "-rotate-12", opacity: "opacity-50" },
    { icon: "🌷", top: "18%", left: "30%", size: "text-2xl", rotate: "rotate-12", opacity: "opacity-80" },
    
    // Middle section
    { icon: "🌺", top: "35%", left: "-5%", size: "text-4xl", rotate: "rotate-6", opacity: "opacity-70" },
    { icon: "🌸", top: "28%", left: "45%", size: "text-xl", rotate: "rotate-12", opacity: "opacity-40" },
    { icon: "🌼", top: "48%", left: "90%", size: "text-3xl", rotate: "-rotate-6", opacity: "opacity-50" },
    { icon: "🌻", top: "42%", left: "10%", size: "text-3xl", rotate: "rotate-12", opacity: "opacity-60" },
    { icon: "🌷", top: "55%", left: "40%", size: "text-lg", rotate: "rotate-3", opacity: "opacity-20" },
    { icon: "🌸", top: "52%", left: "-2%", size: "text-5xl", rotate: "-rotate-12", opacity: "opacity-30" },
    { icon: "🌺", top: "38%", left: "85%", size: "text-4xl", rotate: "rotate-45", opacity: "opacity-60" },
    
    // Bottom section
    { icon: "🌸", top: "65%", left: "4%", size: "text-2xl", rotate: "rotate-12", opacity: "opacity-60" },
    { icon: "🌻", top: "80%", left: "85%", size: "text-4xl", rotate: "-rotate-12", opacity: "opacity-70" },
    { icon: "🌷", top: "72%", left: "70%", size: "text-3xl", rotate: "rotate-45", opacity: "opacity-40" },
    { icon: "🌺", top: "88%", left: "40%", size: "text-4xl", rotate: "-rotate-12", opacity: "opacity-60" },
    { icon: "🌸", top: "90%", left: "15%", size: "text-2xl", rotate: "rotate-45", opacity: "opacity-40" },
    { icon: "🌼", top: "95%", left: "75%", size: "text-3xl", rotate: "rotate-6", opacity: "opacity-50" },
    { icon: "🌷", top: "78%", left: "-5%", size: "text-4xl", rotate: "-rotate-6", opacity: "opacity-50" },
    { icon: "🌸", top: "98%", left: "5%", size: "text-5xl", rotate: "rotate-12", opacity: "opacity-30" },
    { icon: "🌻", top: "85%", left: "50%", size: "text-2xl", rotate: "-rotate-12", opacity: "opacity-80" },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 z-[-1] overflow-visible pb-12">
      {flowers.map((f, i) => (
        <span 
          key={i} 
          className={`absolute ${f.size} ${f.opacity} ${f.rotate} drop-shadow-sm animate-pulse`}
          style={{ top: f.top, left: f.left, animationDuration: `${3 + i}s` }}
        >
          {f.icon}
        </span>
      ))}
    </div>
  );
}
