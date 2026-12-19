"use client";
import {useEffect} from "react";
export default function Page(){
 useEffect(()=>{const s=document.createElement("script");s.src="/play.js";document.body.appendChild(s);return ()=>s.remove()},[]);
 return <main id="root">Настраиваем связь…</main>
}
