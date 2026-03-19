"use client";
export interface StoryPage{text:string;scene_mood:string}
export interface Story{id:string;title:string;pages:StoryPage[];final_page:string;child_name:string;theme:string;date:string}
export function getStories():Story[]{if(typeof window==="undefined")return[];try{return JSON.parse(localStorage.getItem("ss_stories")||"[]")}catch{return[]}}
export function saveStory(s:Story){if(typeof window==="undefined")return;const st=getStories();st.unshift(s);localStorage.setItem("ss_stories",JSON.stringify(st.slice(0,30)))}
export function getChildName():string{if(typeof window==="undefined")return"";return localStorage.getItem("ss_child")||""}
export function setChildName(n:string){if(typeof window!=="undefined")localStorage.setItem("ss_child",n)}
export function getChildAge():number{if(typeof window==="undefined")return 4;return parseInt(localStorage.getItem("ss_age")||"4")}
export function setChildAge(a:number){if(typeof window!=="undefined")localStorage.setItem("ss_age",String(a))}
export function canCreateTonight():boolean{const stories=getStories();if(!stories.length)return true;return new Date(stories[0].date).toDateString()!==new Date().toDateString()}
