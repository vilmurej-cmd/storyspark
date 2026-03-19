"use client";import { motion, AnimatePresence } from "framer-motion";import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";import Link from "next/link";import { useRouter } from "next/navigation";import { useState } from "react";import { getChildName, setChildName, setChildAge, saveStory, type Story } from "@/lib/store";
const themes=[{e:"🌙",l:"Dreamland"},{e:"🦁",l:"Animal Kingdom"},{e:"🚀",l:"Space Explorer"},{e:"🧜",l:"Underwater"},{e:"🏰",l:"Magical Castle"},{e:"🌲",l:"Enchanted Forest"},{e:"🦕",l:"Dinosaurs"},{e:"✨",l:"Surprise Me!"}];
const lessons=["Being brave","Being kind","Sharing","Trying new things","Big feelings","Making friends","Being yourself","Going to sleep"];
const companions=[{e:"🐕",l:"Dog"},{e:"🐈",l:"Cat"},{e:"🐰",l:"Bunny"},{e:"🐉",l:"Dragon"},{e:"🦄",l:"Unicorn"},{e:"🐻",l:"Bear"},{e:"🦉",l:"Owl"}];
type Phase="name"|"theme"|"lesson"|"extras"|"generating"|"done";
export default function CreatePage(){
  const router=useRouter();
  const[phase,setPhase]=useState<Phase>("name");const[name,setName]=useState(getChildName()||"");const[age,setAge]=useState(4);const[theme,setTheme]=useState("");const[lesson,setLesson]=useState("");const[companion,setCompanion]=useState("Bunny");const[color,setColor]=useState("blue");
  const generate=async()=>{setPhase("generating");setChildName(name);setChildAge(age);
    try{const res=await fetch("/api/story",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({child_name:name,theme,lesson,animal_companion:companion,favorite_color:color,age})});const data=await res.json();
      const story:Story={id:`s-${Date.now()}`,title:data.title,pages:data.pages||[],final_page:data.final_page,child_name:name,theme,date:new Date().toISOString()};
      saveStory(story);localStorage.setItem("ss_current",JSON.stringify(story));router.push("/story");
    }catch{setPhase("extras")}};
  return(<div className="min-h-screen bg-[#1E1B4B] relative overflow-hidden">
    <div className="absolute inset-0 pointer-events-none">{Array.from({length:20}).map((_,i)=>(<motion.div key={i} className="absolute w-0.5 h-0.5 rounded-full bg-white/20" style={{left:`${Math.random()*100}%`,top:`${Math.random()*100}%`}} animate={{opacity:[0.1,0.5,0.1]}} transition={{duration:3+Math.random()*3,repeat:Infinity,delay:Math.random()*5}}/>))}</div>
    <div className="relative z-10"><div className="flex items-center px-4 py-4"><Link href="/" className="flex items-center gap-2 text-indigo-300/40 text-sm"><ArrowLeft size={16}/>Back</Link></div>
    <div className="max-w-md mx-auto px-4 pb-20"><AnimatePresence mode="wait">
      {phase==="name"&&<motion.div key="name" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-20}} className="mt-8 text-center space-y-6">
        <span className="text-4xl block">✨</span><h2 className="text-2xl font-black gold">Who&apos;s the hero tonight?</h2>
        <input value={name} onChange={e=>setName(e.target.value)} placeholder="Child's name" className="w-full px-6 py-4 rounded-2xl bg-indigo-900/50 border border-indigo-700/30 text-center text-xl font-bold focus:outline-none focus:border-[#FBBF24]"/>
        <div className="flex justify-center gap-2">{[2,3,4,5,6,7,8].map(a=>(<button key={a} onClick={()=>setAge(a)} className={`w-10 h-10 rounded-xl text-sm font-black ${age===a?"gold-bg text-indigo-950":"bg-indigo-900/50 text-indigo-300/50"}`}>{a}</button>))}</div>
        <button onClick={()=>setPhase("theme")} disabled={!name} className="w-full py-4 rounded-2xl gold-bg text-indigo-950 font-black text-lg disabled:opacity-30">Next →</button>
      </motion.div>}
      {phase==="theme"&&<motion.div key="theme" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-20}} className="mt-8 text-center space-y-6">
        <h2 className="text-2xl font-black gold">Tonight&apos;s adventure</h2>
        <div className="grid grid-cols-2 gap-3">{themes.map(t=>(<button key={t.l} onClick={()=>{setTheme(t.l);setPhase("lesson")}} className={`glass rounded-2xl p-5 text-center transition-all hover:border-[#FBBF2440] ${theme===t.l?"border-[#FBBF24]":""}`}><span className="text-3xl block mb-1">{t.e}</span><p className="text-sm font-bold">{t.l}</p></button>))}</div>
      </motion.div>}
      {phase==="lesson"&&<motion.div key="lesson" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-20}} className="mt-8 text-center space-y-6">
        <h2 className="text-2xl font-black gold">Tonight&apos;s lesson</h2>
        <div className="grid grid-cols-2 gap-3">{lessons.map(l=>(<button key={l} onClick={()=>{setLesson(l);setPhase("extras")}} className="glass rounded-2xl p-4 text-sm font-bold text-center hover:border-[#FBBF2440] transition-all">{l}</button>))}</div>
      </motion.div>}
      {phase==="extras"&&<motion.div key="extras" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-20}} className="mt-8 text-center space-y-6">
        <h2 className="text-xl font-black gold">Fun details</h2>
        <div><p className="text-sm text-indigo-200/40 mb-2">Animal companion</p><div className="flex justify-center gap-2">{companions.map(c=>(<button key={c.l} onClick={()=>setCompanion(c.l)} className={`w-12 h-12 rounded-xl text-xl ${companion===c.l?"gold-bg":"bg-indigo-900/50"}`}>{c.e}</button>))}</div></div>
        <div><p className="text-sm text-indigo-200/40 mb-2">Favorite color</p><div className="flex justify-center gap-2">{["blue","pink","green","purple","red","gold"].map(c=>(<button key={c} onClick={()=>setColor(c)} className={`w-10 h-10 rounded-xl ${color===c?"ring-2 ring-[#FBBF24]":""}`} style={{backgroundColor:{blue:"#60A5FA",pink:"#F472B6",green:"#34D399",purple:"#A78BFA",red:"#F87171",gold:"#FBBF24"}[c]}}/>))}</div></div>
        <button onClick={generate} className="w-full py-4 rounded-2xl gold-bg text-indigo-950 font-black text-lg flex items-center justify-center gap-2"><Sparkles size={20}/>Create My Story!</button>
      </motion.div>}
      {phase==="generating"&&<motion.div key="gen" initial={{opacity:0}} animate={{opacity:1}} className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
        <motion.div animate={{scale:[1,1.2,1],opacity:[0.5,1,0.5]}} transition={{duration:2,repeat:Infinity}}><span className="text-5xl">✨</span></motion.div>
        <p className="text-indigo-200/40 font-bold">Creating {name}&apos;s adventure...</p>
      </motion.div>}
    </AnimatePresence></div></div>
  </div>);
}
