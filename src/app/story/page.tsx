"use client";import { motion, AnimatePresence } from "framer-motion";import { ArrowLeft, ArrowRight, BookOpen, Save } from "lucide-react";import Link from "next/link";import { useEffect, useState } from "react";import { type Story } from "@/lib/store";
export default function StoryPage(){
  const[story,setStory]=useState<Story|null>(null);const[page,setPage]=useState(0);
  useEffect(()=>{try{setStory(JSON.parse(localStorage.getItem("ss_current")||"null"))}catch{}},[]);
  if(!story)return(<div className="min-h-screen bg-[#1E1B4B] flex items-center justify-center"><p className="text-indigo-200/40">No story loaded.</p></div>);
  const totalPages=story.pages.length;const isLast=page>=totalPages;const dimLevel=page>=totalPages-3?Math.min(0.3,(page-(totalPages-3))*0.1):0;
  return(<div className="min-h-screen bg-[#1E1B4B] relative" style={{opacity:1-dimLevel}}>
    <div className="absolute inset-0 pointer-events-none">{Array.from({length:15}).map((_,i)=>(<motion.div key={i} className="absolute w-0.5 h-0.5 rounded-full bg-white/15" style={{left:`${Math.random()*100}%`,top:`${Math.random()*100}%`}} animate={{opacity:[0.1,0.4,0.1]}} transition={{duration:3+Math.random()*3,repeat:Infinity,delay:Math.random()*5}}/>))}</div>
    <div className="relative z-10 max-w-md mx-auto px-6 py-8 min-h-screen flex flex-col">
      <p className="text-center text-sm text-indigo-200/30 mb-2">{page+1} / {totalPages+1}</p>
      {page===0&&<motion.h1 initial={{opacity:0}} animate={{opacity:1}} className="text-3xl font-black text-center mb-8 gold" style={{fontFamily:"'Playfair Display',serif"}}>{story.title}</motion.h1>}
      <div className="flex-1 flex items-center">
        <AnimatePresence mode="wait">
          {!isLast?(<motion.div key={page} initial={{opacity:0,x:50}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-50}} className="w-full">
            <p className="text-xl leading-relaxed text-center" style={{fontFamily:"Georgia,serif"}} dangerouslySetInnerHTML={{__html:story.pages[page]?.text.replace(new RegExp(story.child_name,"g"),`<span style="color:#FBBF24;font-weight:800">${story.child_name}</span>`)}}/>
          </motion.div>):(<motion.div key="final" initial={{opacity:0}} animate={{opacity:1}} className="w-full text-center">
            <span className="text-5xl block mb-6">🌙</span>
            <p className="text-xl gold" style={{fontFamily:"Georgia,serif"}}>{story.final_page}</p>
            <div className="mt-12 space-y-3"><Link href="/library" className="block w-full py-3 rounded-2xl glass text-sm font-bold"><BookOpen size={14} className="inline mr-2"/>Story Library</Link><Link href="/create" className="block w-full py-3 rounded-2xl gold-bg text-indigo-950 font-bold text-sm">Create Another Story</Link></div>
          </motion.div>)}
        </AnimatePresence>
      </div>
      {!isLast&&<div className="flex justify-between mt-8">
        <button onClick={()=>setPage(Math.max(0,page-1))} disabled={page===0} className="px-6 py-3 rounded-2xl glass text-sm font-bold disabled:opacity-20"><ArrowLeft size={14} className="inline mr-1"/>Back</button>
        <button onClick={()=>setPage(page+1)} className="px-6 py-3 rounded-2xl gold-bg text-indigo-950 font-bold text-sm">Next <ArrowRight size={14} className="inline ml-1"/></button>
      </div>}
    </div>
  </div>);
}
