import React, { useState, useEffect } from 'react';
import fotoProfil from './assets/img/profill.jpeg'; // Import gambarnya
import Project_redlimit from './assets/Project/Redlimit_EXAM.pdf'; // Import file PDF
import cert_google from './assets/Cert/google.png'; // Import file PNG
import cert_redlimit from './assets/Cert/redlimit.png'; // Import file PNG
import cert_IDN from './assets/Cert/IDN.png'; // Import file PNG
import cert_cyberAcademy from './assets/Cert/cyberAcademy.png'; // Import file PNG

const Portfolio = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFading(true);
      setTimeout(() => setIsLoading(false), 500); 
    }, 2500); 
    
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoading) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 }); 

    const hiddenElements = document.querySelectorAll('.reveal, .reveal-left');
    hiddenElements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [isLoading]);

  if (isLoading) {
    return (
      <div className={`fixed inset-0 z-[100] bg-[#050505] flex flex-col justify-center items-center font-mono text-[#39FF14] transition-opacity duration-500 ease-out ${isFading ? 'opacity-0' : 'opacity-100'}`}>
        <div className="text-left space-y-2 w-80">
          <p>&gt; Booting PanglimaOS v2.0...</p>
          <p className="animate-pulse text-gray-400">&gt; Loading modules... [OK]</p>
          <p className="animate-pulse delay-75 text-gray-400">&gt; Bypassing firewall... [OK]</p>
          <p className="animate-pulse delay-150 text-gray-400">&gt; Fetching portfolio data... [OK]</p>
          <p className="mt-6 text-2xl font-black text-[#00F0FF] animate-bounce hover-cyber">ACCESS GRANTED_</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen font-sans selection:bg-[#39FF14] selection:text-black bg-[#050505] overflow-x-hidden">
      
      {/* BACKGROUND ANIMATION LAYER */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-cyber-grid animate-grid-pan opacity-60"></div>
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#39FF14] rounded-full blur-[180px] opacity-20 animate-pulse-slow"></div>
        <div className="absolute bottom-40 right-10 w-96 h-96 bg-[#B026FF] rounded-full blur-[180px] opacity-10 animate-pulse-slow"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00F0FF] rounded-full blur-[200px] opacity-10"></div>
      </div>

      <div className="relative z-10">
        
        {/* NAVBAR */}
        <nav className="fixed w-full z-50 flex justify-between items-center p-5 border-b border-gray-800 bg-[#050505]/80 backdrop-blur-md reveal active">
          <div className="font-black text-2xl tracking-tighter uppercase text-white group cursor-pointer hover-cyber inline-block">
            Panglima<span className="text-[#39FF14] animate-pulse">_</span>
          </div>
          <div className="hidden md:flex gap-8 font-bold font-mono text-sm uppercase text-gray-400">
            <a href="#about" className="hover:text-[#39FF14] transition-colors">About</a>
            <a href="#projects" className="hover:text-[#00F0FF] transition-colors">Projects</a>
            <a href="#certifications" className="hover:text-[#B026FF] transition-colors">Certs</a>
          </div>
          <a 
            href="mailto:PANGLIMAIZZA21@GMAIL.COM"
            className="bg-[#050505] text-[#39FF14] px-5 py-2 border-2 border-[#39FF14] font-bold uppercase text-sm hover:bg-[#39FF14] hover:text-black transition-all shadow-[4px_4px_0_0_#39FF14] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
          >
            Let's Talk
          </a>
        </nav>

        {/* HERO SECTION */}
        <header className="pt-32 pb-24 px-6 md:pt-48 md:pb-32 flex flex-col-reverse lg:flex-row items-center justify-between max-w-7xl mx-auto gap-12">
          <div className="flex-1 text-center lg:text-left reveal-left">
            <div className="inline-block bg-[#0A0A0A] text-[#00F0FF] font-mono font-bold px-4 py-1 border border-[#00F0FF] shadow-[4px_4px_0_0_#00F0FF] mb-6 hover-cyber cursor-default">
              <span className="animate-pulse mr-2">█</span> Hello, I am Panglima Izzal Haq
            </div>
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter leading-tight mb-6 text-white drop-shadow-lg">
              I Break Things <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] to-[#00F0FF]">
                To Secure Them.
              </span>
            </h1>
            <p className="text-lg md:text-xl font-mono text-gray-300 mb-10 max-w-xl mx-auto lg:mx-0 bg-[#050505]/50 p-2 rounded border-l-4 border-[#39FF14]">
              Cyber Security Enthusiast & CTF Player. Specializing in Penetration Testing and Bug Bounty Hunting.
            </p>
            
            <div className="flex justify-center lg:justify-start gap-4">
              <a href="#projects" className="bg-[#39FF14] text-black px-8 py-4 border-2 border-[#39FF14] font-bold uppercase text-lg hover:bg-[#0A0A0A] hover:text-[#39FF14] transition-all duration-300 shadow-[6px_6px_0_0_rgba(57,255,20,0.5)] hover:shadow-none hover:translate-y-1 hover:translate-x-1">
                View My Work
              </a>
            </div>
          </div>

          <div className="flex-1 flex justify-center lg:justify-end w-full max-w-md lg:max-w-none reveal">
            <div className="relative animate-float group cursor-crosshair">
              <img 
                src={fotoProfil} 
                alt="Panglima Izzal Haq" 
                className="w-72 h-72 lg:w-96 lg:h-96 object-contain object-center border-4 border-gray-800 grayscale group-hover:grayscale-0 transition-all duration-500 shadow-[16px_16px_0_0_#39FF14]"
              />
              <div className="absolute -bottom-6 -left-6 bg-black text-[#B026FF] border border-[#B026FF] px-4 py-2 font-mono font-bold text-sm flex items-center gap-2 shadow-[4px_4px_0_0_#B026FF] group-hover:scale-110 transition-transform">
                <span className="w-2 h-2 bg-[#B026FF] rounded-full animate-ping"></span>
                STATUS: ONLINE
              </div>
            </div>
          </div>
        </header>

        {/* MARQUEE SKILLS */}
        <div className="w-full bg-[#39FF14] border-y-2 border-black py-3 overflow-hidden relative transform -rotate-1 origin-left z-20 shadow-2xl">
          <div className="animate-marquee font-black text-black text-xl uppercase tracking-widest flex items-center hover:[animation-play-state:paused] cursor-default">
            <span className="mx-6 hover:text-white transition-colors">♦ PENETRATION TESTING</span>
            <span className="mx-6 hover:text-white transition-colors">♦ OWASP TOP 10</span>
            <span className="mx-6 hover:text-white transition-colors">♦ BURP SUITE</span>
            <span className="mx-6 hover:text-white transition-colors">♦ LINUX HARDENING</span>
            <span className="mx-6 hover:text-white transition-colors">♦ CTF PLAYER</span>
            <span className="mx-6 hover:text-white transition-colors">♦ ETHICAL HACKING</span>
            {/* Duplikat */}
            <span className="mx-6">♦ PENETRATION TESTING</span>
            <span className="mx-6">♦ OWASP TOP 10</span>
            <span className="mx-6">♦ BURP SUITE</span>
            <span className="mx-6">♦ LINUX HARDENING</span>
            <span className="mx-6">♦ CTF PLAYER</span>
            <span className="mx-6">♦ ETHICAL HACKING</span>
          </div>
        </div>

        {/* ABOUT SECTION (Terminal Style + Avatar Robot) */}
        <section id="about" className="py-32 px-6 max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-12 reveal">
          
          {/* Avatar Robot Bottts */}
          <div className="w-48 md:w-64 lg:w-1/3 relative animate-float opacity-80 hover:opacity-100 transition-opacity">
             <img 
              src="https://api.dicebear.com/7.x/bottts/svg?seed=PanglimaCyber&baseColor=39FF14&eyes=glow&backgroundColor=transparent" 
              alt="Robot Avatar" 
              className="w-full h-auto drop-shadow-[8px_8px_0_rgba(57,255,20,0.5)] bg-gray-900 rounded-3xl border-4 border-gray-800 hover-cyber p-2"
            />
          </div>

          <div className="w-full lg:w-2/3 bg-[#0A0A0A]/90 backdrop-blur-md border border-gray-700 shadow-[12px_12px_0_0_#111] rounded-lg overflow-hidden group hover:border-[#39FF14]/50 transition-colors">
            <div className="bg-[#111] p-3 flex gap-2 border-b border-gray-800 items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full hover:scale-125 transition-transform"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full hover:scale-125 transition-transform"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full hover:scale-125 transition-transform"></div>
              <div className="ml-4 font-mono text-xs text-gray-500">guest@panglima:~</div>
            </div>
            <div className="p-6 md:p-8 font-mono text-sm md:text-base text-gray-300 space-y-6">
              <div>
                <p><span className="text-[#39FF14]">guest@panglima:~$</span> whoami</p>
                <div className="mt-2 text-white bg-gray-900 inline-block px-2 border border-gray-800 typing-text">
                  Panglima Izzal Haq - Cyber Security Enthusiast
                </div>
              </div>
              <div>
                <p><span className="text-[#39FF14]">guest@panglima:~$</span> cat education.txt</p>
                <div className="mt-2 border-l-2 border-[#00F0FF] pl-4 bg-gray-900/50 py-2 pr-2 hover:-translate-y-1 transition-transform">
                  <p className="font-bold text-[#00F0FF]">Institut Teknologi Nasional (Itenas) Bandung</p>
                  <p>Teknik Informatika (Expected 2025)</p>
                  <p className="text-xs text-gray-400 mt-1">Relevant: Jaringan Komputer, Pentest, Bug Bounty</p>
                </div>
              </div>
              <div>
                <p><span className="text-[#39FF14]">guest@panglima:~$</span> ./show_objective.sh</p>
                <p className="mt-2 text-[#B026FF] hover:text-white transition-colors">&gt; Eager to apply technical skills to secure organization's assets as a Junior Penetration Tester or SOC Analyst.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION (Infinite Auto-Scroll) */}
        <section id="projects" className="py-24 px-6 max-w-full overflow-hidden border-y border-gray-900 mt-20">
          <div className="mb-16 text-center reveal max-w-7xl mx-auto">
            <h2 className="inline-block text-4xl md:text-6xl font-black uppercase text-white bg-[#050505] border-2 border-gray-800 px-8 py-4 shadow-[8px_8px_0_0_#39FF14] hover-cyber cursor-default">
              Featured Projects
            </h2>
            <p className="font-mono text-[#39FF14] animate-pulse mt-4">
              [ Hover to pause and inspect ]
            </p>
          </div>

          {/* Pembungkus utama untuk menyembunyikan yang keluar dari layar */}
          <div className="w-full overflow-hidden relative py-4 reveal">
            {/* Pembungkus animasi bergeser (dari CSS) */}
            <div className="animate-project-scroll flex gap-8 items-stretch cursor-grab active:cursor-grabbing">
              
              {/* === SET PROYEK PERTAMA === */}
              <div className="w-[85vw] md:w-[450px] bg-[#0A0A0A]/90 backdrop-blur-sm border border-gray-700 p-8 flex flex-col group hover:border-[#39FF14] hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 shadow-[8px_8px_0_0_rgba(255,255,255,0.05)] hover:shadow-[8px_8px_0_0_#39FF14]">
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-[#111] text-[#39FF14] text-xs font-mono px-2 py-1 border border-[#39FF14]/30">Python</span>
                  <span className="bg-[#111] text-gray-400 text-xs font-mono px-2 py-1 border border-gray-800">Automation</span>
                </div>
                <h3 className="text-2xl font-black uppercase mb-3 text-white group-hover:text-[#39FF14] transition-colors">ZIP-Bruteforce Tool</h3>
                <p className="font-mono text-sm text-gray-400 mb-8 flex-grow">
                  Tool kustom berbasis Python untuk menguji kekuatan password pada file arsip (ZIP) menggunakan metode Dictionary Attack.
                </p>
                <a href="https://github.com/panglimaIzza/zip-bruteforce-tool" target="_blank" rel="noreferrer" className="w-full text-center bg-[#111] border border-gray-700 text-white font-mono text-sm py-3 uppercase hover:bg-[#39FF14] hover:text-black transition-all">
                  View Source Code ↗
                </a>
              </div>

              <div className="w-[85vw] md:w-[450px] bg-[#0A0A0A]/90 backdrop-blur-sm border border-gray-700 p-8 flex flex-col group hover:border-[#00F0FF] hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 shadow-[8px_8px_0_0_rgba(255,255,255,0.05)] hover:shadow-[8px_8px_0_0_#00F0FF]">
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-[#111] text-[#00F0FF] text-xs font-mono px-2 py-1 border border-[#00F0FF]/30">Pentest</span>
                  <span className="bg-[#111] text-gray-400 text-xs font-mono px-2 py-1 border border-gray-800">OWASP</span>
                </div>
                <h3 className="text-2xl font-black uppercase mb-3 text-white group-hover:text-[#00F0FF] transition-colors">Zero.webapp Audit</h3>
                <p className="font-mono text-sm text-gray-400 mb-8 flex-grow">
                  Audit keamanan menemukan 6 kerentanan kritis termasuk Broken Access Control (IDOR) dan Security Misconfiguration.
                </p>
                {/* Pastikan variabel Project_redlimit sudah Anda import sebelumnya */}
                <a href={Project_redlimit} target="_blank" rel="noreferrer" className="w-full text-center bg-[#111] border border-gray-700 text-white font-mono text-sm py-3 uppercase hover:bg-[#00F0FF] hover:text-black transition-all">
                  View Report ↗
                </a>
              </div>

              <div className="w-[85vw] md:w-[450px] bg-[#0A0A0A]/90 backdrop-blur-sm border border-gray-700 p-8 flex flex-col group hover:border-[#B026FF] hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 shadow-[8px_8px_0_0_rgba(255,255,255,0.05)] hover:shadow-[8px_8px_0_0_#B026FF]">
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-[#111] text-[#B026FF] text-xs font-mono px-2 py-1 border border-[#B026FF]/30">Server</span>
                  <span className="bg-[#111] text-gray-400 text-xs font-mono px-2 py-1 border border-gray-800">Linux & UFW</span>
                </div>
                <h3 className="text-2xl font-black uppercase mb-3 text-white group-hover:text-[#B026FF] transition-colors">Linux Hardening</h3>
                <p className="font-mono text-sm text-gray-400 mb-8 flex-grow">
                  Penguatan sistem Ubuntu Server dengan konfigurasi custom SSH (port 2222) dan penetapan rule firewall UFW strict.
                </p>
                <a href="https://www.linkedin.com/posts/panglima-izzal-haq_dokumentasi-hardening-activity-7337142065874509824-MNPP" target="_blank" rel="noreferrer" className="w-full text-center bg-[#111] border border-gray-700 text-white font-mono text-sm py-3 uppercase hover:bg-[#B026FF] hover:text-black transition-all">
                  View Documentation ↗
                </a>
              </div>
              
              <div className="w-[85vw] md:w-[450px] bg-[#0A0A0A]/90 backdrop-blur-sm border border-gray-700 p-8 flex flex-col group hover:border-yellow-400 hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 shadow-[8px_8px_0_0_rgba(255,255,255,0.05)] hover:shadow-[8px_8px_0_0_#FBBF24]">
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-[#111] text-yellow-400 text-xs font-mono px-2 py-1 border border-yellow-400/30">CTF</span>
                  <span className="bg-[#111] text-gray-400 text-xs font-mono px-2 py-1 border border-gray-800">Web Exploit</span>
                </div>
                <h3 className="text-2xl font-black uppercase mb-3 text-white group-hover:text-yellow-400 transition-colors">FIT COMPETITION CTF</h3>
                <p className="font-mono text-sm text-gray-400 mb-8 flex-grow">
                  Mengeksploitasi kelemahan RSA dan menyelesaikan tantangan Web Exploit.
                </p>
                <a href="https://docs.google.com/document/d/1N9f0Z2oG5icv9qOdu8a70QrWrpOvc4S2niXTjldC5So/edit?usp=sharing" target="_blank" className="w-full text-center bg-[#111] border border-gray-700 text-white font-mono text-sm py-3 uppercase hover:bg-yellow-400 hover:text-black transition-all">
                  View Report ↗
                </a>
              </div>

              <div className="w-[85vw] md:w-[450px] bg-[#0A0A0A]/90 backdrop-blur-sm border border-gray-700 p-8 flex flex-col group hover:border-[#B026FF] hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 shadow-[8px_8px_0_0_rgba(255,255,255,0.05)] hover:shadow-[8px_8px_0_0_#B026FF]">
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-[#111] text-[#B026FF] text-xs font-mono px-2 py-1 border border-[#B026FF]/30">IOT</span>
                  <span className="bg-[#111] text-gray-400 text-xs font-mono px-2 py-1 border border-gray-800">Internet of Things</span>
                </div>
                <h3 className="text-2xl font-black uppercase mb-3 text-white group-hover:text-[#B026FF] transition-colors">Safe Box IoT</h3>
                <p className="font-mono text-sm text-gray-400 mb-8 flex-grow">
                  Kotak penyimpanan paket berbasis IoT ini menyediakan ruang penitipan aman dengan kunci elektronik dan sensor real-time yang dapat dikontrol jarak jauh untuk memfasilitasi pengiriman tanpa kehadiran pemilik rumah.
                </p>
                <a href="https://canva.link/3fny863n6f836p1" target="_blank" rel="noreferrer" className="w-full text-center bg-[#111] border border-gray-700 text-white font-mono text-sm py-3 uppercase hover:bg-[#B026FF] hover:text-black transition-all">
                  View Documentation ↗
                </a>
              </div>

              {/* === SET PROYEK KEDUA (DUPLIKAT) === */}
              {/* Ini penting agar setelah slide terakhir, tidak ada ruang kosong dan langsung menyambung kembali ke awal */}
              <div className="w-[85vw] md:w-[450px] bg-[#0A0A0A]/90 backdrop-blur-sm border border-gray-700 p-8 flex flex-col group hover:border-[#39FF14] hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 shadow-[8px_8px_0_0_rgba(255,255,255,0.05)] hover:shadow-[8px_8px_0_0_#39FF14]">
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-[#111] text-[#39FF14] text-xs font-mono px-2 py-1 border border-[#39FF14]/30">Python</span>
                  <span className="bg-[#111] text-gray-400 text-xs font-mono px-2 py-1 border border-gray-800">Automation</span>
                </div>
                <h3 className="text-2xl font-black uppercase mb-3 text-white group-hover:text-[#39FF14] transition-colors">ZIP-Bruteforce Tool</h3>
                <p className="font-mono text-sm text-gray-400 mb-8 flex-grow">
                  Tool kustom berbasis Python untuk menguji kekuatan password pada file arsip (ZIP) menggunakan metode Dictionary Attack.
                </p>
                <a href="https://github.com/panglimaIzza/zip-bruteforce-tool" target="_blank" rel="noreferrer" className="w-full text-center bg-[#111] border border-gray-700 text-white font-mono text-sm py-3 uppercase hover:bg-[#39FF14] hover:text-black transition-all">
                  View Source Code ↗
                </a>
              </div>

              <div className="w-[85vw] md:w-[450px] bg-[#0A0A0A]/90 backdrop-blur-sm border border-gray-700 p-8 flex flex-col group hover:border-[#00F0FF] hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 shadow-[8px_8px_0_0_rgba(255,255,255,0.05)] hover:shadow-[8px_8px_0_0_#00F0FF]">
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-[#111] text-[#00F0FF] text-xs font-mono px-2 py-1 border border-[#00F0FF]/30">Pentest</span>
                  <span className="bg-[#111] text-gray-400 text-xs font-mono px-2 py-1 border border-gray-800">OWASP</span>
                </div>
                <h3 className="text-2xl font-black uppercase mb-3 text-white group-hover:text-[#00F0FF] transition-colors">Zero.webapp Audit</h3>
                <p className="font-mono text-sm text-gray-400 mb-8 flex-grow">
                  Audit keamanan menemukan 6 kerentanan kritis termasuk Broken Access Control (IDOR) dan Security Misconfiguration.
                </p>
                <a href={Project_redlimit} target="_blank" rel="noreferrer" className="w-full text-center bg-[#111] border border-gray-700 text-white font-mono text-sm py-3 uppercase hover:bg-[#00F0FF] hover:text-black transition-all">
                  View Report ↗
                </a>
              </div>

              <div className="w-[85vw] md:w-[450px] bg-[#0A0A0A]/90 backdrop-blur-sm border border-gray-700 p-8 flex flex-col group hover:border-[#B026FF] hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 shadow-[8px_8px_0_0_rgba(255,255,255,0.05)] hover:shadow-[8px_8px_0_0_#B026FF]">
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-[#111] text-[#B026FF] text-xs font-mono px-2 py-1 border border-[#B026FF]/30">Server</span>
                  <span className="bg-[#111] text-gray-400 text-xs font-mono px-2 py-1 border border-gray-800">Linux & UFW</span>
                </div>
                <h3 className="text-2xl font-black uppercase mb-3 text-white group-hover:text-[#B026FF] transition-colors">Linux Hardening</h3>
                <p className="font-mono text-sm text-gray-400 mb-8 flex-grow">
                  Penguatan sistem Ubuntu Server dengan konfigurasi custom SSH (port 2222) dan penetapan rule firewall UFW strict.
                </p>
                <a href="https://www.linkedin.com/posts/panglima-izzal-haq_dokumentasi-hardening-activity-7337142065874509824-MNPP" target="_blank" rel="noreferrer" className="w-full text-center bg-[#111] border border-gray-700 text-white font-mono text-sm py-3 uppercase hover:bg-[#B026FF] hover:text-black transition-all">
                  View Documentation ↗
                </a>
              </div>
              
              <div className="w-[85vw] md:w-[450px] bg-[#0A0A0A]/90 backdrop-blur-sm border border-gray-700 p-8 flex flex-col group hover:border-yellow-400 hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 shadow-[8px_8px_0_0_rgba(255,255,255,0.05)] hover:shadow-[8px_8px_0_0_#FBBF24]">
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-[#111] text-yellow-400 text-xs font-mono px-2 py-1 border border-yellow-400/30">CTF</span>
                  <span className="bg-[#111] text-gray-400 text-xs font-mono px-2 py-1 border border-gray-800">Web Exploit</span>
                </div>
                <h3 className="text-2xl font-black uppercase mb-3 text-white group-hover:text-yellow-400 transition-colors">FIT COMPETITION CTF</h3>
                <p className="font-mono text-sm text-gray-400 mb-8 flex-grow">
                  Mengeksploitasi kelemahan RSA dan menyelesaikan tantangan Web Exploit.
                </p>
                <a href="https://docs.google.com/document/d/1N9f0Z2oG5icv9qOdu8a70QrWrpOvc4S2niXTjldC5So/edit?usp=sharing" target="_blank" className="w-full text-center bg-[#111] border border-gray-700 text-white font-mono text-sm py-3 uppercase hover:bg-yellow-400 hover:text-black transition-all">
                  View Report ↗
                </a>
              </div>

              <div className="w-[85vw] md:w-[450px] bg-[#0A0A0A]/90 backdrop-blur-sm border border-gray-700 p-8 flex flex-col group hover:border-[#B026FF] hover:-translate-y-2 hover:scale-[1.02] transition-all duration-300 shadow-[8px_8px_0_0_rgba(255,255,255,0.05)] hover:shadow-[8px_8px_0_0_#B026FF]">
                <div className="flex flex-wrap gap-2 mb-6">
                  <span className="bg-[#111] text-[#B026FF] text-xs font-mono px-2 py-1 border border-[#B026FF]/30">IOT</span>
                  <span className="bg-[#111] text-gray-400 text-xs font-mono px-2 py-1 border border-gray-800">Internet Of Things</span>
                </div>
                <h3 className="text-2xl font-black uppercase mb-3 text-white group-hover:text-[#B026FF] transition-colors">Safe Box IoT</h3>
                <p className="font-mono text-sm text-gray-400 mb-8 flex-grow">
                  Kotak penyimpanan paket berbasis IoT ini menyediakan ruang penitipan aman dengan kunci elektronik dan sensor real-time yang dapat dikontrol jarak jauh untuk memfasilitasi pengiriman tanpa kehadiran pemilik rumah.
                </p>
                <a href="https://canva.link/3fny863n6f836p1" target="_blank" rel="noreferrer" className="w-full text-center bg-[#111] border border-gray-700 text-white font-mono text-sm py-3 uppercase hover:bg-[#B026FF] hover:text-black transition-all">
                  View Documentation ↗
                </a>
              </div>

            </div>
          </div>
        </section>

        {/* CERTIFICATIONS SECTION */}
        <section id="certifications" className="py-24 px-6 max-w-7xl mx-auto border-t border-gray-800">
          <div className="mb-16 text-center reveal">
            <h2 className="inline-block text-4xl md:text-6xl font-black uppercase text-white bg-[#050505] border-2 border-[#00F0FF] px-8 py-4 shadow-[8px_8px_0_0_#00F0FF] hover-cyber cursor-default">
              Certifications
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 reveal">
            {/* Sertifikat 1 */}
            <a href="https://www.linkedin.com/in/panglima-izzal-haq/details/certifications/" target="_blank" rel="noreferrer" className="bg-[#0A0A0A]/80 backdrop-blur-md border border-gray-700 group hover:-translate-y-2 transition-all overflow-hidden flex flex-col hover:border-[#00F0FF] shadow-lg cursor-crosshair">
              <div className="h-40 overflow-hidden relative border-b border-gray-800">
                <img src={cert_google} alt="Google" className="w-full h-full object-cover group-hover:scale-125 group-hover:rotate-3 transition-all duration-700 opacity-60 group-hover:opacity-100" />
                <div className="absolute top-2 left-2 bg-[#050505] text-[#00F0FF] text-xs font-mono px-2 py-1 border border-gray-700">Google</div>
              </div>
              <div className="p-4 flex-grow">
                <h4 className="font-bold text-lg text-white leading-tight mb-2 group-hover:text-[#00F0FF] transition-colors">Cybersecurity Foundations</h4>
              </div>
            </a>

            {/* Sertifikat 2 */}
            <a href="https://www.linkedin.com/in/panglima-izzal-haq/details/certifications/" target="_blank" rel="noreferrer" className="bg-[#0A0A0A]/80 backdrop-blur-md border border-gray-700 group hover:-translate-y-2 transition-all overflow-hidden flex flex-col hover:border-[#39FF14] shadow-lg cursor-crosshair">
              <div className="h-40 overflow-hidden relative border-b border-gray-800">
                <img src={cert_IDN} alt="IDN" className="w-full h-full object-cover group-hover:scale-125 group-hover:-rotate-3 transition-all duration-700 opacity-60 group-hover:opacity-100" />
                <div className="absolute top-2 left-2 bg-[#050505] text-[#39FF14] text-xs font-mono px-2 py-1 border border-gray-700">ID-Networkers</div>
              </div>
              <div className="p-4 flex-grow">
                <h4 className="font-bold text-lg text-white leading-tight mb-2 group-hover:text-[#39FF14] transition-colors">Cyber Security Bootcamp</h4>
              </div>
            </a>

            {/* Sertifikat 3 */}
            <a href="https://www.linkedin.com/in/panglima-izzal-haq/details/certifications/" target="_blank" rel="noreferrer" className="bg-[#0A0A0A]/80 backdrop-blur-md border border-gray-700 group hover:-translate-y-2 transition-all overflow-hidden flex flex-col hover:border-[#B026FF] shadow-lg cursor-crosshair">
              <div className="h-40 overflow-hidden relative border-b border-gray-800">
                <img src={cert_redlimit} alt="Redlimit" className="w-full h-full object-cover group-hover:scale-125 group-hover:rotate-3 transition-all duration-700 opacity-60 group-hover:opacity-100" />
                <div className="absolute top-2 left-2 bg-[#050505] text-[#B026FF] text-xs font-mono px-2 py-1 border border-gray-700">Redlimit</div>
              </div>
              <div className="p-4 flex-grow">
                <h4 className="font-bold text-lg text-white leading-tight mb-2 group-hover:text-[#B026FF] transition-colors">Are You Ready To Be Pentester</h4>
              </div>
            </a>

            {/* Sertifikat 4 */}
            <a href="https://www.linkedin.com/in/panglima-izzal-haq/details/certifications/" target="_blank" rel="noreferrer" className="bg-[#0A0A0A]/80 backdrop-blur-md border border-gray-700 group hover:-translate-y-2 transition-all overflow-hidden flex flex-col hover:border-gray-400 shadow-lg cursor-crosshair">
              <div className="h-40 overflow-hidden relative border-b border-gray-800">
                <img src={cert_cyberAcademy} alt="Cyber Academy" className="w-full h-full object-cover group-hover:scale-125 group-hover:-rotate-3 transition-all duration-700 opacity-60 group-hover:opacity-100" />
                <div className="absolute top-2 left-2 bg-[#050505] text-gray-300 text-xs font-mono px-2 py-1 border border-gray-700">Cyber Academy</div>
              </div>
              <div className="p-4 flex-grow">
                <h4 className="font-bold text-lg text-white leading-tight mb-2 group-hover:text-white transition-colors">Red Team Fundamental</h4>
              </div>
            </a>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-gray-800 bg-[#050505]/80 backdrop-blur-xl text-white py-20 px-6 text-center mt-20 reveal">
          <h2 className="text-3xl md:text-5xl font-black uppercase mb-6 drop-shadow-md hover-cyber inline-block cursor-default">Let's Secure the <span className="text-[#39FF14]">Future.</span></h2>
          <p className="font-mono text-sm text-gray-400 mb-12 max-w-2xl mx-auto">
            Currently open for opportunities as a Junior Penetration Tester or SOC Analyst in Katapang, Bandung, or remote.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            <a href="https://www.linkedin.com/in/panglima-izzal-haq/" target="_blank" rel="noreferrer" className="flex-1 min-w-[150px] bg-[#111] text-[#0077B5] px-6 py-4 border border-[#0077B5]/50 font-mono font-bold uppercase hover:bg-[#0077B5] hover:text-white hover:border-[#0077B5] transition-all hover:-translate-y-1 shadow-lg hover:shadow-[0_4px_15px_rgba(0,119,181,0.5)]">
              LinkedIn
            </a>
            <a href="https://github.com/panglimaIzza" target="_blank" rel="noreferrer" className="flex-1 min-w-[150px] bg-[#111] text-white px-6 py-4 border border-gray-600 font-mono font-bold uppercase hover:bg-white hover:text-black transition-all hover:-translate-y-1 shadow-lg hover:shadow-[0_4px_15px_rgba(255,255,255,0.3)]">
              GitHub
            </a>
            <a href="https://hackerone.com/sahacing?type=user" target="_blank" rel="noreferrer" className="flex-1 min-w-[150px] bg-[#111] text-white px-6 py-4 border border-white/50 font-mono font-bold uppercase hover:bg-white hover:text-black transition-all hover:-translate-y-1 shadow-lg hover:shadow-[0_4px_15px_rgba(255,255,255,0.5)]">
              HackerOne
            </a>
            <a href="https://tryhackme.com/p/sahaCing" target="_blank" rel="noreferrer" className="flex-1 min-w-[150px] bg-[#111] text-[#39FF14] px-6 py-4 border border-[#39FF14]/50 font-mono font-bold uppercase hover:bg-[#39FF14] hover:text-black hover:border-[#39FF14] transition-all hover:-translate-y-1 shadow-lg hover:shadow-[0_4px_15px_rgba(57,255,20,0.5)]">
              TryHackMe
            </a>
          </div>
        </footer>

      </div>
    </div>
  );
};

export default Portfolio;