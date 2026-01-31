'use client';
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Script from 'next/script';
import { Great_Vibes } from 'next/font/google';

const greatVibes = Great_Vibes({ 
  subsets: ['latin'], 
  weight: '400' 
});

export default function Home() {
  const [step, setStep] = useState(0);
  const [activeTab, setActiveTab] = useState('events'); 
  
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [registeredEvents, setRegisteredEvents] = useState<string[]>([]);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const laughRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => { setStep(1); }, 10000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.1; 
    const stopTime = 190;

    const handleTimeUpdate = () => {
      if (audio.currentTime >= stopTime) {
        audio.pause();
        audio.currentTime = 0; 
        audio.play()
      }
    };

    audio.addEventListener('timeupdate', handleTimeUpdate);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, []);

  useEffect(() => {
    if (laughRef.current) {
        laughRef.current.volume = 0.4; 
        laughRef.current.play().catch(e => console.log("Autoplay laugh bloqué", e));
    }
  }, []);

  const handleOpenBottle = () => setStep(2);
  const [currentImage, setCurrentImage] = useState(0);
  
  const handleOpenSite = () => {
    setStep(3);
    if (audioRef.current) {
      audioRef.current.play().catch(err => console.log("Audio bloqué:", err));
    }
    if (laughRef.current) {
        laughRef.current.pause();
        laughRef.current.currentTime = 0;
    }
  };

  const handleRegister = async (eventItem: any) => {
    const idString = String(eventItem.id);
    
    if (registeredEvents.includes(idString)) return;
    
    setRegisteredEvents([...registeredEvents, idString]);

    try {
      await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          eventId: idString 
        }),
      });
      console.log("Compteur +1 réussi !");
    } catch (err) {
      console.error("Erreur compteur", err);
    }
  };

  const crewMembers = [
    { name: "Key Pak", role: "Capitaine de l'équipage", desc: "Capitaine de l'équipage et ange déchu, ayant réunis divers cas sociaux afin d'en former un équipage dominant de GrandLine.", img: "/keypak.png"},
    { name: "Riker Sai", role: "Fondateur Du Parchemin", desc: "Membre de l'équipage, née d'un union encore inconnu, archer de ces mers, Riker sai sera la pour répondre à toutes questions concernant le parchemin / Lunapark. \n\nMissive privé : Tyro2 ", img: "/rikeraura.png"},
    { name: "Renko Ren", role: "Vice-Capitaine Lunawave", desc: "Vice Capitaine de l'équipage des Lunawave, mais aussi illustre forgeron de l'équipage, il bat le fer aussi fort qu'il ne défend ses principes.", img: "/renko.png"},
    { name: "Ryukiro Ren", role: "Tête pensante", desc: "Frère du Vice Capitaine et tête pensante de l'équipage, il manie les 4 éléments primordiaux avec une grande dexterité.", img: "/ryuukiro.png"},
    { name: "Taishin Kariku", role: "Diplomate Lunawave", desc: "Taishin maître dans l'art de la copie, à des rêves propre à sa personne et des idéaux des plus noble, il est le diplomate phare des Lunawave.", img: "/taishin.png"},
    { name: "Jafar Bigberry's", role: "Le Gros", desc: "Jafar Bigberry's, détenteur du plus grand bar de east blue, le bigberry's bar, il reste encore un des plus grands mystère de ce monde.", img: "/jafar.png"},
    { name: "Hakuryuu", role: "Bras Gauche", desc: "Hakuryuu, bras gauche de l'équipage des Lunawave est le bouclier le plus résistant de son équipage, il est une force de la nature.", img: "/natsu.png"},
    { name: "Leti Pak", role: "Le bizarre", desc: "Le plus bizarre de tous, mais aussi le frère du capitaine de l'équipage, il est le bouclier, le sacrifice nécessaire au Lunawave...", img: "/leti.png"},
  ];

  const eventsList = [
    { 
      id: 1,
      title: "CONCERT SHATTA X Loterie", 
      desc: "Un événement musical unique organisé par les Lunawave vous attends avec le meilleur musicien de Shatta, Joel !",
      fullDesc: "Une soirée, une expérience unique, proposé par Lunawave et une star de la marine : Joel accompagné d'un évenement unique, la loterie spécial Lunawave ! Il suffit de payer le prix d'entrée pour participez à la loterie spécial (lots : Rubis / Obsidienne / écailles). Vous retrouverez aussi : Boissons, jeux d'argents, Business parlez vous autour d'un concert SENSASS dans un cadre neutre. \nnb: LunaPark étant sous la juridiction des lunawave, le cadre se voudra neutre, tous pirates/marines/civils débordant se verront virés et écoperont de lourdes sanctions",
      date: "Dimanche 1er Février",
      time: "21H00",
      price: "500 BERRYS",
      bookingEnabled: true,
      img: "/salle_concert.png",
      imgs: [
        "/salle_concert.png",
        "/joelaura.png",
        "/joelaura2.jpg"
      ]
    },
    { 
      id: 2,
      title: "COMBAT DE SUMO", 
      desc: "Venez assister à des chocs de titans à mains nu dans des arènes transpirantes !", 
      fullDesc: "L'arène du Groove 4 tremble déjà, un combat ancestral de sumo, opposant L'Homme à lui même, qu'il soit pirate, marine ou civil ainsi que des PARIS de folie, misez sur votre champion !! Si vous souhaitez vous inscrire en tant que participants aux combats, merci de contacter le fondateur du parchemin, des berrys seront à la clé !",
      date: "Prochainement . . .",
      time: "???",
      price: "???",
      bookingEnabled: false,
      img: "/sumo.jpg",
      imgs: [
        "/sumo.jpg",
        "/sumo2.webp",
      ]
    },
    { 
      id: 3,
      title: "Face à Face", 
      desc: "Une guerre/bataille se prépare ? Les participants de cette guerre se parleront dans un face à face des plus tendu !", 
      fullDesc: "Lorsque l'ombre d'une guerre arrive et que la tension est à son paroxisme, retrouvez les acteurs de celle ci au LunaPark, ils se parleront lors d'un face à face sans prendre de détour. Si vous prévoyez une guerre/bataille, vous pouvez vous inscrire en tant que participant et non spectateur du face à face en contactant le fondateur du parchemin, des berrys seront à la clé !",
      date: "prochainement . . .",
      time: "???",
      price: "???",
      bookingEnabled: false,
      img: "/faceaface.webp",
      imgs: [
        "/faceaface.webp",
        "/faceaface2.webp",
        "/guerre.webp",
      ]
    }
  ];

  return (
    <div className="relative min-h-screen w-full font-[OnePiece] text-white flex flex-col items-center select-none overflow-x-hidden">
      <Script src="https://flackr.github.io/scroll-timeline/dist/scroll-timeline.js" strategy="beforeInteractive" />
      <audio ref={laughRef} src="/laugh.mp3" />
      <audio ref={audioRef} src="/bgmusic.mp3" />
      <div className="fixed inset-[0] z-[-1] overflow-hidden">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="absolute w-full h-full object-cover"
        >
          <source src="/bganimate.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {step === 0 && (
        <div 
          className="intro-screen fixed inset-0 z-[100] flex flex-col items-center justify-center text-center px-4"
          style={{
            backgroundImage: "url('/fondetoile.jpeg')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        >
            {/* Overlay noir semi-transparent pour améliorer la lisibilité du texte sur les étoiles */}
            <div className="absolute inset-0 bg-black/60 z-0"></div>

            <div className="intro-text-container relative w-full max-w-4xl h-[400px] flex items-center justify-center z-10">
              
              {/* 2. Conteneur des Lunes (Derrière le texte) */}
              {/* z-0 pour être derrière le texte, pointer-events-none pour ne pas gêner */}
              <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none">
                  {/* Lune 1 : Croissant (Synchronisé avec le 1er texte) */}
                  <img 
                    src="/lune1.png" 
                    alt="Lune croissant" 
                    className="absolute w-48 h-48 md:w-64 md:h-64 object-contain opacity-0 drop-shadow-[0_0_30px_rgba(34,211,238,0.4)]"
                    // Commence un peu avant le texte (0.2s) et dure 3.5s
                    style={{ animation: 'moonSequence 3s linear forwards 0.2s' }} 
                  />

                  {/* Lune 3 : Gibbeuse (Synchronisé avec le 3ème texte) */}
                  <img 
                    src="/lune3.png" 
                    alt="Lune gibbeuse" 
                    className="absolute w-56 h-56 md:w-80 md:h-80 object-contain opacity-0 drop-shadow-[0_0_40px_rgba(192,132,252,0.6)]"
                    // Commence vers 6.2s
                    style={{ animation: 'moonSequence 3s linear forwards 3s' }} 
                  />

                   {/* Lune 4 : Pleine Lune finale (Apparaît à la fin et reste) */}
                   <img 
                    src="/lune4.png" 
                    alt="Pleine lune" 
                    className="absolute w-64 h-64 md:w-96 md:h-96 object-contain opacity-0 drop-shadow-[0_0_50px_rgba(192,132,252,0.8)]"
                    // Apparaît vers 9s, juste avant que toute l'intro ne disparaisse
                    style={{ animation: 'moonFinalAppear 1.5s ease-out forwards 6s' }} 
                  />
              </div>

              {/* 3. Les Textes (z-10 pour être devant les lunes) */}
              <p className="intro-text absolute z-10" style={{ animation: 'textShow 3s forwards 0.5s' }}>
                <span className="neon-text text-cyan-400 text-[55px] md:text-4xl font-black">
                  Les mers vous ont appelés
                </span>
              </p>
              <p className="intro-text text-white text-[45px] md:text-3xl font-bold absolute z-10" style={{ animationDelay: '3.5s' }}>
                <span className="greeneon-text text-[55px] md:text-4xl font-black">
                  Elles vous ont dirigés jusqu&apos;à cette bouteille à la mer
                </span>
              </p>
              <p className="intro-text absolute z-10" style={{ animation: 'textShow 3s forwards 6.5s' }}>
                <span className="neon-purple text-[55px] md:text-4xl font-black">
                  Jusqu&apos;à Lunawave, jusqu&apos;à LunaPark !
                </span>
              </p>
            </div>
        </div>
      )}

      {/* --- STEP 1: BOTTLE --- */}
      {step === 1 && (
        <div className="fixed inset-0 z-[100] bg-black flex h-screen w-screen flex-col items-center justify-center animate-in fade-in duration-1000">
          <div className="relative cursor-pointer hover:scale-105 transition-transform duration-300">
            <img src="/bouteille_fermee2.png" onClick={handleOpenBottle} className="max-h-[50vh] w-auto object-contain drop-shadow-[0_0_30px_rgba(34,211,238,0.6)]" alt="Bouteille" />
          </div>
          <p className="mt-2 text-cyan-400 text-xl font-black italic tracking-widest uppercase animate-pulse drop-shadow-[0_0_10px_rgba(34,211,238,0.8)]">Ouvrez la bouteille</p>
        </div>
      )}

      {/* --- STEP 2: PARCHMENT --- */}
      {step === 2 && (
        <div className="fixed inset-0 z-[100] bg-black flex h-screen w-screen flex-col items-center justify-center animate-in zoom-in duration-700">
          <div className="relative cursor-pointer hover:rotate-2 transition-transform duration-300">
            <img src="/parchemin_fermee.png" onClick={handleOpenSite} className="max-h-[40vh] w-auto object-contain drop-shadow-[0_0_30px_rgba(192,132,252,0.6)]" alt="Parchemin" />
          </div>
          <p className="mt-2 text-purple-400 text-xl font-black italic tracking-widest uppercase animate-pulse drop-shadow-[0_0_10px_rgba(192,132,252,0.8)]">Ouvrir le message</p>
        </div>
      )}

      {/* --- MAIN SITE (Step 3) --- */}
      <div className={`w-full min-h-screen transition-all duration-300 flex flex-col items-center relative ${step === 3 ? 'opacity-100 z-10' : 'opacity-0 pointer-events-none h-0 overflow-hidden'} ${selectedEvent ? 'blur-background' : ''}`}>

        {/* 1. LOGO FLOTTANT (Haut Gauche) */}
        {/* fixed = reste accroché à l'écran quand on scroll. z-50 = passe au dessus de tout */}
        <div 
          className="absolute top-[6px] left-[6px] z-50 cursor-pointer hover:scale-105 transition-transform duration-300 drop-shadow-[0_0_15px_rgba(0,0,0,0.8)]"
          onClick={() => setActiveTab('events')}
        >
          {/* Ici tu peux mettre la taille que tu veux (w-32, w-40, w-48...) sans rien casser */}
          <img 
            src="/Logo_lunawave.png" 
            alt="Logo Lunawave" 
            className="w-auto md:w-48 h-[150px] object-contain" 
          />
        </div>

        {/* 2. MENU FLOTTANT (Haut Droite) */}
        <div className="absolute top-[65px] right-[15px] z-50">
          <div className="flex items-center bg-black/40 backdrop-blur-md p-1.5 rounded-full shadow-lg gap-[10px]">
            <button 
              onClick={() => setActiveTab('events')} 
              className={`px-5 py-2 rounded-full text-[20px] font-[OnePiece] bg-transparent md:text-xs font-black tracking-[0.15em] uppercase transition-all duration-300 border-none cursor-pointer text-[#22d3ee] ${
                activeTab === 'events' 
                  ? 'bg-[#22d3ee] text-black text-shadow-[0_0_15px_rgba(34,211,238,0.5)]' 
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              Événements
            </button>
            <button 
              onClick={() => setActiveTab('crew')} 
              className={`px-5 py-2 rounded-full text-[20px] font-[OnePiece] bg-transparent md:text-xs font-black tracking-[0.15em] uppercase transition-all duration-300 border-none cursor-pointer text-[#c084fc] ${
                activeTab === 'crew' 
                  ? 'bg-[#c084fc] text-black text-shadow-[0_0_15px_rgba(192,132,252,0.5)]' 
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              Contacts
            </button>
          </div>
        </div>

        {/* DYNAMIC CONTENT */}
        
        {/* === EVENTS TAB === */}
        {activeTab === 'events' && (
          <div className="w-full flex flex-col items-center animate-in fade-in slide-in-from-bottom-8 duration-700">
            <div className="w-full max-w-6xl pt-[35px] md:pt-20 px-8 text-center flex flex-col items-center mb-[30px]">
              <p className="text-[20px] md:text-[16px] font-bold text-600 tracking-[0.5em] uppercase mb-[32px]" style={{ color: '#22d3ee', textShadow: '0 0 10px rgba(34,211,238,0.5)' }}>Sabaody Park • Groove 4</p>
              <h1 className="text-4xl md:text-7xl font-black italic uppercase leading-none drop-shadow-2xl text-white">
                futurs<br/>
                <span className="stroke-text" style={{ color: 'transparent', WebkitTextStroke: '1.5px #c084fc' }}>événements</span>
              </h1>
            </div>

            <div className="w-full max-w-7xl mx-auto py-10 md:py-16 px-4 md:px-8 flex justify-center text-[23px]">
              <div className="grid grid-cols-3 md:grid-cols-3 gap-12 w-full justify-items-center">
                {eventsList.map((card) => (
                  <div key={card.id} className="event-card w-full max-w-[400px] min-h-[560px] group flex flex-col overflow-hidden border border-white/5 rounded-[2rem] bg-[#0a0a0a] hover:border-purple-500/50 transition-all duration-500 shadow-xl hover:shadow-[0_0_30px_rgba(192,132,252,0.15)]">
                    <div className="w-full h-[250px] overflow-hidden">
                      <img src={card.img} alt={card.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    </div>
                    <div className="p-8 pb-12 text-center flex flex-col h-[90px]">
                      <h4 className="text-2xl font-black italic uppercase mb-4 tracking-tight leading-tight text-white">{card.title}</h4>
                      <p className="px-[30px] text-gray-400 text-sm italic leading-relaxed flex-grow mb-8 h-[50px]">{card.desc}</p>
                      <div className="pt-[20px]">
                        <button 
                          onClick={() => setSelectedEvent(card)}
                          className="btn-details color-white mx-auto inline-block hover:scale-105 transition-transform cursor-pointer"
                        >
                          DÉTAILS
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* === CREW TAB === */}
        {activeTab === 'crew' && (
          <div className="w-full flex flex-col items-center animate-in fade-in slide-in-from-bottom-8 duration-700 mt-[50px]">
             <div className="w-full max-w-6xl pt-12 md:pt-20 px-8 text-center flex flex-col items-center mb-[50px]">
              <p className="text-[23px] md:text-[13px] font-bold tracking-[0.5em] uppercase mb-4" style={{ color: '#c084fc', textShadow: '0 0 10px rgba(192,132,252,0.5)' }}>Les Lunawave</p>
              <h1 className="text-9xl md:text-9xl font-black italic uppercase leading-none text-white drop-shadow-2xl">
                NOTRE<br/>
                <span className="stroke-text" style={{ color: 'transparent', WebkitTextStroke: '1.5px #22d3ee' }}>ÉQUIPAGE</span>
              </h1>
            </div>

            <div className="w-full max-w-7xl mx-auto py-10 md:py-16 px-4 md:px-8 flex justify-center">
              <div className="grid grid-cols-3 gap-[100px] md:grid-cols-3 w-full justify-items-center">
                {crewMembers.map((member, i) => (
                  <div key={i} className="event-card w-full max-w-[350px] min-h-[450px] group flex flex-col overflow-hidden border border-white/5 rounded-[2rem] bg-[#0a0a0a] hover:border-cyan-500/50 transition-all duration-500 shadow-xl hover:shadow-[0_0_30px_rgba(34,211,238,0.15)]">
                    <div className="w-full h-[300px] overflow-hidden relative">
                       <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0" />
                       <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-90"></div>
                       <div className="absolute bottom-[10px] left-[0px] right-[0px] text-center z-10">
                         <h3 className="text-[28px] font-black italic uppercase tracking-tighter text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">{member.name}</h3>
                         <p className="text-[11px] font-bold uppercase tracking-[0.2em] mt-1 " style={{ color: '#22d3ee' }}>{member.role}</p>
                       </div>
                    </div>
                    <div className="p-8 text-center flex-grow flex flex-col justify-center">
                      <p className="text-gray-400 text-[20px] px-[10px] text-sm italic leading-relaxed">{member.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>

      {/* --- NOUVEAU : MODAL DÉTAILS ÉVÉNEMENT --- */}
      {selectedEvent && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/80">
    
          <div 
            className="absolute inset-0" 
            onClick={() => 
              { setSelectedEvent(null);
                setCurrentImage(0);
              }}
          />
        
          <div className="relative mt-[70px] w-[700px] max-w-5xl bg-[#0a0a0a] border border-[#22d3ee]/30 rounded-[3rem] overflow-hidden shadow-[0_0_80px_rgba(34,211,238,0.4)] flex flex-col md:flex-row max-h-[90vh] z-10">
            
            <button 
                onClick={() => setSelectedEvent(null)}
                className="absolute top-[16] right-[18] z-[210] bg-black/50 hover:bg-white/20 rounded-full transition-all duration-200 group bg-transparent border-none cursor-pointer"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-[25] w-[25] mt-[3] text-white group-hover:scale-110 transition-transform " fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
            </button>

            {/* Image Slider (Gauche) */}
            <div className="w-[700px] md:w-1/2 h-[350] md:h-auto relative overflow-hidden group">

              {/* SLIDER */}
              <div
                className="flex h-full transition-transform duration-500 ease-out"
                style={{
                  transform: `translateX(-${currentImage * 100}%)`
                }}
              >
                {selectedEvent.imgs && selectedEvent.imgs.length > 0 ? (
                  selectedEvent.imgs.map((src: string, i: number) => (
                    <img
                      key={i}
                      src={src}
                      alt={`${selectedEvent.title} ${i + 1}`}
                      className="w-full h-full object-cover flex-shrink-0"
                    />
                  ))
                ) : (
                   <img
                      src={selectedEvent.img}
                      alt={selectedEvent.title}
                      className="w-full h-full object-cover flex-shrink-0"
                    />
                )}
              </div>

              <div className="absolute bottom-[10px] left-1/2 -translate-x-1/2 flex gap-[10px] z-20">
                {selectedEvent.imgs && selectedEvent.imgs.length > 1 &&
                  selectedEvent.imgs.map((_: string, index: number) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImage(index)}
                      className={`
                        w-[20px] h-[20px] rounded-full transition-colors duration-300 cursor-pointer border-none
                        ${currentImage === index ? 'bg-[#c084fc] shadow-[0_0_5px_2px_var(--lunawave-blue),0_0_10px_4px_var(--lunawave-blue)]' 
                        : 'bg-white/50 shadow-[0_0_3px_1px_var(--lunawave-blue)]'}
                      `}
                    />
                  ))
                }
              </div>

              {/* GRADIENT */}
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-[#0a0a0a] to-transparent opacity-90 pointer-events-none" />
              {/* FLECHE GAUCHE - FIX: Utilisation d'un vrai SVG chevron, retrait de la bordure et du fond gris */}
              {selectedEvent.imgs && selectedEvent.imgs.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImage((prev) => prev === 0 ? selectedEvent.imgs.length - 1 : prev - 1);
                  }}
                  className="absolute left-[10px] top-1/2 -translate-y-1/2 z-20 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 outline-none focus:outline-none bg-transparent border-none cursor-pointer"
                >
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] transition-colors duration-300 stroke-[white] hover:stroke-[#c084fc]">
                    <path d="M15 19l-7-7 7-7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              )}

              {/* FLECHE DROITE - SANS BORDURE NI FOND PAR DEFAUT */}
              {selectedEvent.imgs && selectedEvent.imgs.length > 1 && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentImage((prev) => prev === selectedEvent.imgs.length - 1 ? 0 : prev + 1);
                  }}
                  className="absolute right-[10px] top-1/2 -translate-y-1/2 z-20 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 outline-none focus:outline-none bg-transparent border-none cursor-pointer"
                >
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] transition-colors duration-300 stroke-[white] hover:stroke-[#c084fc]">
                    <path d="M9 5l7 7-7 7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              )}
            </div>


            {/* Texte (Droite) */}
            <div className="w-full md:w-1/2 p-[10] md:p-12 flex flex-col justify-center relative overflow-y-auto">
              
              <div className="mb-2">
                <span className="text-[#22d3ee] text-[10px] font-bold tracking-[0.4em] uppercase">Info Événement</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-black italic uppercase leading-none text-white mb-8 drop-shadow-lg">{selectedEvent.title}</h2>
              
              {/* Grille d'infos */}
              <div className="grid grid-cols-2 gap-x-4 border-y border-white/10">
                <div>
                  <p className="text-gray-500 text-[12px] font-bold uppercase tracking-wider mb-1">Date</p>
                  <p className="text-white font-bold text-lg">{selectedEvent.date}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-[12px] font-bold uppercase tracking-wider mb-1">Heure</p>
                  <p className="text-white font-bold text-lg">{selectedEvent.time}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-[12px] font-bold uppercase tracking-wider mb-1">Prix</p>
                  <p className="text-[#22d3ee] font-bold text-lg" style={{ textShadow: '0 0 10px rgba(34,211,238,0.4)' }}>{selectedEvent.price}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-[12px] font-bold uppercase tracking-wider mb-1">Lieu</p>
                  <p className="text-white font-bold text-lg">Groove 4</p>
                </div>
              </div>

              <div className="p-[8px]">
                <p className="text-gray-300 text-[20px] text-sm leading-relaxed font-medium whitespace-pre-line text-center mr-[25px]">
                  {selectedEvent.fullDesc}
                </p>
              </div>

              {/* BOUTON CENTRÉ */}
              <div className="pointer-events-auto">
                {!selectedEvent.bookingEnabled ? (
                  
                  // --- CAS : PROCHAINEMENT ---
                  <div className="px-8 py-4 rounded-xl bg-white/5">
                    <p className="text-gray-400 text-center font-black italic uppercase tracking-widest text-xl animate-pulse">
                      PROCHAINEMENT . . .
                    </p>
                  </div>

                ) : (
                <>
                {registeredEvents.includes(String(selectedEvent.id)) ? (
                  // --- CAS 1 : DÉJÀ INSCRIT (Affiche le texte) ---
                  <div className="flex items-center gap-3 animate-in fade-in zoom-in duration-300 text-center flex mx-auto justify-center">
                    <span className="text-[#34ff61] text-3xl font-bold">✓</span>
                      <p className="text-[#34ff61] font-black italic uppercase tracking-widest text-xl drop-shadow-[0_0_10px_rgba(52,255,97,0.5)]">
                        VOUS ÊTES INSCRIT
                      </p>
                  </div>
                    ) : (
                      // --- CAS 2 : PAS ENCORE INSCRIT (Affiche le bouton) ---
                  <button
                    onClick={() => handleRegister(selectedEvent)}
                    className="btnreserve flex w-fit mx-auto px-10 bg-gradient-to-r from-[#22d3ee] to-[#c084fc] text-black font-black py-4 rounded-xl hover:scale-[1.02] transition-all uppercase tracking-widest shadow-[0_0_20px_rgba(34,211,238,0.4)]"
                  >
                    RÉSERVER MA PLACE
                  </button>
                )}
                </>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- BUBBLE SYSTEM --- */}
      {step === 3 && (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          {[...Array(20)].map((_, i) => {
            const size = Math.random() * 30 + 10; 
            const left = Math.random() * 100; 
            const duration = Math.random() * 10 + 10; 
            const delay = Math.random() * 10; 
            return (
              <div 
                key={i} 
                className="bubble absolute bottom-[-50px]" 
                style={{
                  left: `${left}%`,
                  width: `${size}px`,
                  height: `${size}px`,
                  animation: `floatUp ${duration}s linear infinite`,
                  animationDelay: `${delay}s`,
                  opacity: 0.15,
                  background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.2), rgba(34, 211, 238, 0.1))',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '50%'
                }} 
              />
            );
          })}
        </div>
      )}

      <style jsx global>{`
        @keyframes floatUp {
          0% { transform: translateY(0) scale(1); opacity: 0; }
          20% { opacity: 0.2; }
          80% { opacity: 0.2; }
          100% { transform: translateY(-120vh) scale(1.2); opacity: 0; }
        }
      `}</style>
    </div>
  );
}