"use client";import { motion } from "framer-motion";import { ArrowLeft } from "lucide-react";import Link from "next/link";
export default function AboutPage(){return(<div className="min-h-screen bg-[#1E1B4B]"><div className="max-w-md mx-auto px-4 py-6">
  <Link href="/" className="flex items-center gap-2 text-indigo-300/40 text-sm mb-8"><ArrowLeft size={16}/>Back</Link>
  <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} className="text-center space-y-6">
    <span className="text-5xl block">🌙</span><h1 className="text-3xl font-black gold">STORY SPARK</h1>
    <p className="text-indigo-200/40">Every child deserves to be the hero of their own story.</p>
    <div className="glass rounded-2xl p-5 text-left space-y-2"><p className="font-bold" style={{color:"#22C55E"}}>✓ Zero ads</p><p className="font-bold" style={{color:"#22C55E"}}>✓ Zero data collection</p><p className="font-bold" style={{color:"#22C55E"}}>✓ COPPA compliant</p></div>
    <p className="text-xs text-indigo-300/20">Built by <a href="https://vilmureventures.com" className="text-indigo-300/30">Vilmure Ventures</a></p>
  </motion.div>
</div></div>);}
