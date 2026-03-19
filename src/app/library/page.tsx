"use client";import { motion } from "framer-motion";import { ArrowLeft, Book } from "lucide-react";import Link from "next/link";import { useEffect, useState } from "react";import { getStories, type Story } from "@/lib/store";
export default function LibraryPage(){
  const[stories,setStories]=useState<Story[]>([]);useEffect(()=>{setStories(getStories())},[]);
  return(<div className="min-h-screen bg-[#1E1B4B]"><div className="max-w-md mx-auto px-4 py-6">
    <Link href="/" className="flex items-center gap-2 text-indigo-300/40 text-sm mb-6"><ArrowLeft size={16}/>Back</Link>
    <h1 className="text-2xl font-black gold mb-2">{stories[0]?.child_name||"Your"}&apos;s Library</h1>
    <p className="text-sm text-indigo-200/30 mb-6">{stories.length} stories created</p>
    {stories.length===0?<div className="text-center py-20"><Book size={32} className="text-indigo-300/20 mx-auto mb-3"/><p className="text-indigo-200/30">No stories yet.</p><Link href="/create" className="text-sm gold mt-2 inline-block">Create your first →</Link></div>:
    <div className="space-y-3">{stories.map((s,i)=>(<motion.button key={s.id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.05}} onClick={()=>{localStorage.setItem("ss_current",JSON.stringify(s));window.location.href="/story"}}
      className="w-full glass rounded-2xl p-4 text-left"><p className="font-bold text-sm gold" style={{fontFamily:"'Playfair Display',serif"}}>{s.title}</p><p className="text-xs text-indigo-200/30 mt-1">{s.theme} · {new Date(s.date).toLocaleDateString()}</p></motion.button>))}</div>}
  </div></div>);
}
