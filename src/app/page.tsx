"use client";import { motion } from "framer-motion";import { ArrowRight } from "lucide-react";import Link from "next/link";
export default function HomePage(){return(<div className="min-h-screen bg-[#1E1B4B] relative overflow-hidden">
  <div className="absolute inset-0 pointer-events-none">{Array.from({length:30}).map((_,i)=>(<motion.div key={i} className="absolute w-0.5 h-0.5 rounded-full bg-white/30" style={{left:`${Math.random()*100}%`,top:`${Math.random()*100}%`}} animate={{opacity:[0.2,0.8,0.2]}} transition={{duration:2+Math.random()*3,repeat:Infinity,delay:Math.random()*4}}/>))}</div>
  <section className="relative min-h-screen flex flex-col items-center justify-center px-4">
    <motion.div initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} className="relative z-10 text-center max-w-lg">
      <motion.div className="text-6xl mb-6 inline-block" animate={{y:[0,-6,0]}} transition={{duration:4,repeat:Infinity}}>🌙</motion.div>
      <h1 className="text-5xl sm:text-6xl font-black tracking-tight mb-4 gold">STORY SPARK</h1>
      <p className="text-xl text-indigo-200/60 mb-3">A brand new bedtime story.</p><p className="text-lg text-indigo-200/40 mb-10">Every single night.</p>
      <Link href="/create" className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl gold-bg text-indigo-950 font-black text-lg hover:opacity-90 transition-all group">Create Tonight&apos;s Story <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/></Link>
    </motion.div>
  </section>
  <footer className="border-t border-indigo-800/30 py-8 px-4 text-center"><p className="text-xs text-indigo-300/30">A <a href="https://vilmureventures.com" className="text-indigo-300/40">Vilmure Ventures</a> App — Zero Ads. Zero Data.</p></footer>
</div>);}
