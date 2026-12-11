"use client";

import myselfImage from "./Myself.jpeg";
import StaggerTestimonials from "../components/StaggerTestimonials";
import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";


import {
  InstagramLogo,
  LinkedinLogo,
  WhatsappLogo,
  BehanceLogo,
} from "@phosphor-icons/react";

export default function Home() {
const [cursorText, setCursorText] = useState("");
const [cursorVisible, setCursorVisible] = useState(false);

const [mousePosition, setMousePosition] = useState({
  x: 0,
  y: 0,
});
  

const [showWho, setShowWho] = useState(false);

const whoRef = useRef(null);
const [showSpace, setShowSpace] = useState(false);

const spaceRef = useRef(null);

const [showFeatured, setShowFeatured] = useState(false);

const featuredRef = useRef(null);


const [showSideQuest, setShowSideQuest] = useState(false);
const sideQuestRef = useRef(null);

const [showFooter, setShowFooter] = useState(false);
const footerRef = useRef(null);
    
useEffect(() => {
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let animFrame;

  const moveCursor = (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
  };

  const animate = () => {
    currentX += (targetX - currentX) * 0.08;
    currentY += (targetY - currentY) * 0.08;
    setMousePosition({ x: currentX, y: currentY });
    animFrame = requestAnimationFrame(animate);
  };

  animate();
  window.addEventListener("mousemove", moveCursor);

  return () => {
    window.removeEventListener("mousemove", moveCursor);
    cancelAnimationFrame(animFrame);
  };
}, []);

useEffect(() => {
  const makeObserver = (setter) =>
    new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setter(true);
      },
      { threshold: 0, root: null }
    );

  const obs2 = makeObserver(setShowSideQuest);
  const obs3 = makeObserver(setShowFooter);
  const obs4 = makeObserver(setShowFeatured);
  const obs5 = makeObserver(setShowWho);
  const obs6 = makeObserver(setShowSpace);

  if (sideQuestRef.current) obs2.observe(sideQuestRef.current);
  if (footerRef.current) obs3.observe(footerRef.current);
  if (featuredRef.current) obs4.observe(featuredRef.current);
  if (whoRef.current) obs5.observe(whoRef.current);
  if (spaceRef.current) obs6.observe(spaceRef.current);

  return () => {
    obs2.disconnect();
    obs3.disconnect();
    obs4.disconnect();
    obs5.disconnect();
    obs6.disconnect();
  };
}, []);
  


const [time, setTime] = useState("");
const [mounted, setMounted] = useState(false);

useEffect(() => {

  setMounted(true);

}, []);

useEffect(() => {

  const updateTime = () => {

    const now = new Date();

const formattedTime = now.toLocaleString("en-US", {
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

setTime(formattedTime.toUpperCase());



  };

  updateTime();

  const interval = setInterval(updateTime, 1000);

  return () => clearInterval(interval);

}, []);





return (
    
    <main className="bg-[#FFF8EE] min-h-[5100px] relative z-0 animate-fade">
      {/* NAVBAR */}

      <nav className="relative mx-auto h-[52px] w-full max-w-[1536px]">

        {/* LEFT LOGO */}
        <div className="absolute left-4 top-[22px] min-[900px]:left-[10px]">

          <p className="text-[13px] font-[600] tracking-[-0.25px] text-black leading-none">
            SWAPNIL VERMA.
          </p>

        </div>

        {/* CENTER NAV */}
        <div className="absolute left-1/2 top-[22px] flex -translate-x-1/2 items-center">

          <p className="hidden text-[13px] text-[#2332FF] leading-none min-[560px]:block">
            Home
          </p>

          <p className="ml-[44px] hidden text-[13px] text-[#B9B9B9] leading-none min-[560px]:block">
            About
          </p>

          <a
          href="#who-am-i"
          className="text-[13px] leading-none text-[#B9B9B9] transition-colors duration-300 hover:text-[#2332FF] min-[560px]:ml-[44px]"
          >
          About
          </a>

          <p className="ml-[44px] hidden text-[13px] text-[#B9B9B9] leading-none min-[560px]:block">
            Side Quest
          </p>

        </div>

        {/* RIGHT SIDE */}
        <div className="absolute right-[288px] top-[22px] hidden items-center min-[1024px]:flex">

          <p className="text-[12px] text-[#B9B9B9] leading-none">
               {mounted ? time : ""}
          </p>
        </div>
        <div className="absolute right-4 top-[22px] flex items-center min-[900px]:right-[28px]">

          <p className="text-[13px] text-[#2332FF] font-[500] leading-none">
            LETS WORK
          </p>

        </div>

      </nav>

      {/* NAVBAR BOTTOM LINE */}
      <div className="w-full h-[1px] bg-[#D8D2C8]" />
      
{/* LEFT HERO SECTION */}

<section aria-label="Introduction" className="absolute inset-x-0 top-[53px] z-[1] mx-auto grid w-full max-w-[1536px] grid-cols-2 items-start gap-x-4 gap-y-5 px-4 pt-8 min-[560px]:px-8 min-[900px]:block min-[900px]:min-h-[807px] min-[900px]:px-0 min-[900px]:pt-0">

  {/* INTRO TEXT */}
  <div className="order-1 col-span-2 min-[900px]:absolute min-[900px]:left-[10px] min-[900px]:top-[92px]">

    <h1 className="text-[clamp(42px,4.1vw,62px)] leading-[0.96] tracking-[-0.065em] text-black font-[500]">
      Hello!
    </h1>

    <h1 className="text-[clamp(42px,4.1vw,62px)] leading-[0.96] tracking-[-0.065em] text-black font-[500] mt-[6px]">

      I’m{" "}

      <span className="text-[#2332FF]">
        Swapnil.
      </span>

    </h1>
   </div>


{/* CENTER HERO SECTION */}

<section className="order-2 col-span-2 w-full max-w-[668px] min-[900px]:absolute min-[900px]:left-[29%] min-[900px]:top-[90px] min-[900px]:w-[43%]">

  {/* INTRO TEXT */}
  <h2 className="text-[clamp(22px,2.25vw,34px)] leading-[1.4] tracking-[-0.053em] font-[500]">

    <span className="text-[#2332FF]">
      UI/UX and Aspiring product designer
    </span>

    <span className="text-[#B9B9B9]">
      {" "}creating story-driven experiences across interfaces, motion, and digital media.
    </span>

  </h2>

  {/* RESUME BUTTON */}
  <a
  href="/Resume.pdf"
  target="_blank"
  rel="noopener noreferrer"
  className="group relative mt-4 inline-flex min-[900px]:mt-[42px] h-[38px] w-[106px] items-center justify-between"
>
  <span className="absolute inset-0 translate-x-[7px] translate-y-[7px] bg-[#2332FF] opacity-0 transition-all duration-500 ease-out group-hover:translate-x-[4px] group-hover:translate-y-[4px] group-hover:opacity-100" />

  <span className="relative z-10 flex h-full w-full items-center justify-between bg-black px-[12px] text-[14px] font-[500] tracking-[-0.3px] text-white transition-all duration-500 ease-out group-hover:-translate-y-[3px] group-hover:bg-[#000000] group-hover:shadow-[0_8px_22px_rgba(35,50,255,0.18)]">
    <span>Resume</span>
    <span className="text-[20px] leading-none">↗</span>
  </span>
</a>

</section>

{/* RIGHT HERO SECTION */}

<section className="order-3 col-span-2 grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 gap-y-2 min-[900px]:absolute min-[900px]:right-[28px] min-[900px]:top-[92px] min-[900px]:block min-[900px]:w-[24%] min-[900px]:max-w-[364px]">

  {/* AVAILABILITY */}
  <div className="col-span-2 flex items-center gap-[10px]">

    <div className="w-[8px] h-[8px] rounded-full bg-[#32D74B]" />

    <p className="text-[15px] text-black font-[500] tracking-[-0.4px]">
      Available for work
    </p>

  </div>

  {/* IMAGE */}
  <div className="h-[120px] w-[102px] overflow-hidden min-[900px]:mt-[22px] min-[900px]:ml-auto min-[900px]:h-auto min-[900px]:w-full min-[900px]:max-w-[220px] min-[900px]:aspect-[11/13]">

    <img
      src={myselfImage.src}
      alt="Swapnil Verma"
      className="w-full h-full object-cover"
    />

  </div>


{/* BLUE TEXT */}
<div className="flex flex-col min-[900px]:mt-[18px] min-[900px]:items-end">

  <p className="text-[17px] leading-[28px] tracking-[-0.6px] text-[#2332FF] font-[500]">

    UI/UX Designer

  </p>

  <p className="text-[17px] leading-[28px] tracking-[-0.6px] text-[#2332FF] font-[500]">

    Based In Dehradun

  </p>

  <p className="text-[17px] leading-[28px] tracking-[-0.6px] text-[#2332FF] font-[500]">

    2026

  </p>

</div>
</section>

  {/* CONTACT */}
  <div className="order-6 min-w-0 wrap-anywhere min-[900px]:absolute min-[900px]:right-[12%] min-[900px]:top-[622px]">

    <p className="text-[14px] leading-[24px] tracking-[-0.3px] text-black font-[500]">

      swapnilv868@gmail.com

    </p>

    <p className="text-[14px] leading-[24px] tracking-[-0.3px] text-black font-[500]">

      8799937225

    </p>

  </div>

  {/* COPYRIGHT */}
  <p className="order-8 justify-self-end text-[14px] text-black font-[500] min-[900px]:absolute min-[900px]:right-8 min-[900px]:top-[650px]">

    © 2026

  </p>

{/* SOCIAL ICONS */}

<div className="order-4 col-span-2 flex items-center gap-[20px] min-[900px]:absolute min-[900px]:left-[10px] min-[900px]:top-[291px] min-[900px]:flex-col">

  {/* BEHANCE */}
  <p className="text-[18px] font-[400] tracking-[-1px] text-black ransition-colors duration-340 hover:text-[#2332FF] cursor-pointer leading-none">
    Bē
  </p>

  {/* LINKEDIN */}
  <LinkedinLogo
    size={20}
    weight="light"
    className="text-black transition-colors duration-340 hover:text-[#2332FF] cursor-pointer"
  />

  {/* INSTAGRAM */}
  <InstagramLogo
    size={20}
    weight="light"
    className="text-black transition-colors duration-340 hover:text-[#2332FF] cursor-pointer"
/>

  {/* WHATSAPP */}
  <WhatsappLogo
    size={20}
    weight="light"
    className="text-black transition-colors duration-340 hover:text-[#2332FF] cursor-pointer"
  />

</div>

{/* BOTTOM LABELS */}

<div className="order-5 min-w-0 min-[900px]:absolute min-[900px]:left-[10px] min-[900px]:top-[537px] min-[900px]:w-[255px]">

  {/* ROW 1 */}
  <div className="pb-[12px] border-b border-[#CFC7BC]">
    <p className="text-[14px] font-[500] tracking-[-0.2px] text-black leading-none">
      Aspiring Product Designer
    </p>
  </div>

  {/* ROW 2 */}
  <div className="py-[12px] border-b border-[#CFC7BC]">
    <p className="text-[14px] font-[500] tracking-[-0.2px] text-black leading-none">
      UI/UX Designer
    </p>
  </div>

  {/* ROW 3 */}
  <div className="py-[12px] border-b border-[#CFC7BC]">
    <p className="text-[14px] font-[500] tracking-[-0.2px] text-black leading-none">
      Graphic Designer
    </p>
  </div>

  {/* ROW 4 */}
  <div className="pt-[12px]">
    <p className="text-[14px] font-[500] tracking-[-0.2px] text-black leading-none">
      Editor
    </p>
  </div>

</div>

{/* SCROLL CUE */}

<section className="order-7 flex flex-col items-start min-[900px]:absolute min-[900px]:left-1/2 min-[900px]:top-[601px] min-[900px]:-translate-x-1/2 min-[900px]:items-center">

  {/* SCROLL TEXT */}
  <p className="text-[14px] tracking-[-0.3px] text-black font-[500]">

    Scroll to Explore

  </p>

  {/* ARROW */}
  <div className="mt-[2px] text-[#2332FF] text-[26px] leading-none animate-bounce">

    ⌄

  </div>

</section>


<div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden opacity-[0.38] min-[900px]:block">
  <div className="absolute inset-y-0 left-[27.35%] w-px bg-[#D8D2C8]" />
  <div className="absolute inset-y-0 right-[27.35%] w-px bg-[#D8D2C8]" />
</div>

</section>

{/* SOFT WEBSITE COLUMN GUIDES */}

<div className="pointer-events-none absolute inset-x-0 bottom-0 top-[860px] z-0 opacity-[0.38]">
  <div className="absolute bottom-0 left-[420px] top-0 w-px bg-[#D8D2C8]" />
  <div className="absolute bottom-0 right-[420px] top-0 w-px bg-[#D8D2C8]" />
</div>


{/* FEATURED WORK SECTION */}
<section id="featured-work"

  ref={featuredRef}

  className={`absolute top-[860px] left-0 w-full px-[10px]
  transition-all duration-1000 ease-out
  ${
    showFeatured
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-[80px]"
  }`}

>


  {/* TOP ROW */}
  <div className="grid grid-cols-4 mb-[68px]">

    {/* LEFT TITLE */}
    <div className="col-span-1 flex items-center">

      <p className="text-[14px] tracking-[-0.3px] font-[500] text-black leading-none">

        Featured Work

      </p>

      <span className="ml-[2px] text-[13px] text-[#2332FF] font-[600] leading-none">

        [4]

      </span>

    </div>

    {/* EMPTY */}
    <div />

    {/* EMPTY */}
    <div />

    {/* RIGHT DESCRIPTION */}
    <div className="flex justify-end">

      <p className="w-[180px] text-right text-[11px] leading-[16px] tracking-[-0.2px] text-[#8E8E8E]">

        A glimpse into the UX solutions I’ve designed — research-driven, user-focused, and purposeful.

      </p>

    </div>

  </div>

  {/* PROJECT GRID */}
  <div className="grid grid-cols-2 gap-[10px]">

    {/* CARD 1 */}
    <div
  onMouseEnter={() => {
    setCursorVisible(true);
    setCursorText("View Case Study");
  }}
  onMouseLeave={() => {
    setCursorVisible(false);
  }}
>

      {/* TOP INFO */}
      <div className="flex justify-between mb-[10px]">

        <div>

          <p className="text-[13px] font-[600] uppercase text-black">

            Folkmap Board

          </p>

          <p className="text-[11px] uppercase text-[#2332FF] mt-[2px]">

            Ethnography UX Case Study

          </p>

        </div>

        <div className="text-right">

          <p className="text-[13px] font-[600] uppercase text-black">

            5 Months

          </p>

          <p className="text-[11px] uppercase text-[#B9B9B9] mt-[2px]">

            UX Research

          </p>

        </div>
        <div
  onMouseEnter={() => {
    setCursorVisible(true);
    setCursorText("View Case Study");
  }}
  onMouseLeave={() => {
    setCursorVisible(false);
  }}
></div>

      </div>

      {/* IMAGE */}
      <div className="w-full h-[340px] bg-[#D9D9D9]" />

    </div>

    {/* CARD 2 */}
    <div>

      {/* TOP INFO */}
      <div className="flex justify-between mb-[10px]">

        <div>

          <p className="text-[13px] font-[600] uppercase text-black">

            Blurt Bomb

          </p>

          <p className="text-[11px] uppercase text-[#2332FF] mt-[2px]">

            Game Design Case Study

          </p>

        </div>

        <div className="text-right">

          <p className="text-[13px] font-[600] uppercase text-black">

            6 Months

          </p>

          <p className="text-[11px] uppercase text-[#B9B9B9] mt-[2px]">

            Game Design

          </p>

        </div>

      </div>

      {/* IMAGE */}
      <div className="w-full h-[340px] bg-[#D9D9D9]" />

    </div>

    {/* CARD 3 */}
    <div className="mt-[18px]">

      {/* TOP INFO */}
      <div className="flex justify-between mb-[10px]">

        <div>

          <p className="text-[13px] font-[600] uppercase text-black">

            Saphire Watch

          </p>

          <p className="text-[11px] uppercase text-[#2332FF] mt-[2px]">

            Interaction Design Case Study

          </p>

        </div>

        <div className="text-right">

          <p className="text-[13px] font-[600] uppercase text-black">

            4 Months

          </p>

          <p className="text-[11px] uppercase text-[#B9B9B9] mt-[2px]">

            UX Case Study

          </p>

        </div>

      </div>

      {/* IMAGE */}
      <div className="w-full h-[340px] bg-[#D9D9D9]" />

    </div>

    {/* CARD 4 */}
    <div className="mt-[18px]">

      {/* TOP INFO */}
      <div className="flex justify-between mb-[10px]">

        <div>

          <p className="text-[13px] font-[600] uppercase text-black">

            SPHURTI 2025

          </p>

          <p className="text-[11px] uppercase text-[#2332FF] mt-[2px]">

            Event Website Design

          </p>

        </div>

        <div className="text-right">

          <p className="text-[13px] font-[600] uppercase text-black">

            2 Months

          </p>

          <p className="text-[11px] uppercase text-[#B9B9B9] mt-[2px]">

            Website Design

          </p>

        </div>

      </div>

      {/* IMAGE */}
      <div className="w-full h-[340px] bg-[#D9D9D9]" />

    </div>

  </div>

  {/* BUTTON */}
  <div className="flex justify-end mt-[24px]">

    <button className="w-[118px] h-[34px] bg-black text-white text-[12px] font-[500] transition-all duration-300 hover:opacity-80">

      View Projects →

    </button>

  </div>

</section>

{/* WHO AM I SECTION */}

<section
  id="who-am-i"
  ref={whoRef}
  className={`scroll-mt-[80px] absolute top-[1980px] left-[12px] w-full
  ${
    showWho
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-[60px]"
  }`}

>

  {/* TITLE */}
  <div className="flex items-center">

    <h2 className="text-[22px] tracking-[-1px] font-[600] text-black leading-none pb-[2px]">

      Who am I

    </h2>

  </div>

  {/* LARGE TEXT */}
  <div className="mt-[62px] max-w-[660px]">

    <h1 className="text-[28px] leading-[38px] tracking-[-2px] font-[580]">

      <span className="text-[#2332FF]">

        My personality is essentially a stack of visual obsessions.

      </span>

      <span className="text-[#B7B7B7]">

        {" "}Outside of design, I’m usually capturing people through my lens or getting lost in films and series with beautiful storytelling.

      </span>

    </h1>

  </div>

  {/* QUOTE CARD */}
  <div className="relative mt-[42px] w-[480px] overflow-hidden rounded-[18px] border border-[#D6D6D6] bg-[#BEBEBE]/40 backdrop-blur-md px-[12px] py-[28px]">

    {/* NOISE TEXTURE */}
<div
  className="absolute inset-0 opacity-[0.12] mix-blend-multiply pointer-events-none"
  style={{
    backgroundImage:
      "url('https://www.transparenttextures.com/patterns/asfalt-light.png')",
  }}
/>

    {/* QUOTE */}
    <p className="relative text-[18px] leading-[32px] tracking-[-0.6px] text-black font-[500]">

      “Design is the art of noticing stories before others do.”

    </p>

    {/* AUTHOR */}
    <p className="relative mt-[10px] text-[16px] tracking-[-0.4px] text-[#2332FF] font-[600]">

      — Swapnil Verma

    </p>

  </div>

</section>

{/* MY SPACE SECTION */}

<section

  ref={spaceRef}

  className={`absolute top-[2590px] left-0 w-full px-[28px]
  transition-all duration-1000 ease-out
  ${
    showSpace
      ? "opacity-100 translate-y-0"
      : "opacity-0 translate-y-[70px]"
  }`}

>

  {/* TOP TITLE */}
  <div>

    <p className="text-[19px] tracking-[-0.8px] font-[600] text-black leading-none">

      My Space

    </p>

  </div>

  {/* INTRO TEXT */}
  <div className="mt-[42px] max-w-[1220px]">

    <h1 className="text-[34px] leading-[50px] tracking-[-2.2px] font-[500]">

      <span className="text-[#B8B8B8]">

        Here’s a glimpse into my creative world,

      </span>

      <span className="text-[#2332FF]">

        {" "}where design, storytelling, and visuals come together to create impactful experiences.

      </span>

    </h1>

  </div>

  {/* TABLE */}
  <div className="mt-[76px] border-t border-[#D8D2C8]">

    {/* ROW 1 */}
    <div className="grid grid-cols-[260px_1fr_360px] min-h-[158px] border-b border-[#D8D2C8]">

      {/* LEFT */}
      <div className="pt-[38px]">

        <p className="text-[17px] tracking-[-0.7px] font-[600] text-black">

          Expertise

        </p>

      </div>

      {/* CENTER */}
      <div />

      {/* RIGHT */}
      <div className="pt-[38px]">

        <div className="flex flex-col gap-[7px]">

          <p className="text-[16px] tracking-[-0.45px] text-black font-[500] leading-none">
            UI/UX Design
          </p>

          <p className="text-[16px] tracking-[-0.45px] text-black font-[500] leading-none">
            User Research
          </p>

          <p className="text-[16px] tracking-[-0.45px] text-black font-[500] leading-none">
            Prototyping
          </p>

          <p className="text-[16px] tracking-[-0.45px] text-black font-[500] leading-none">
            Visual Storytelling
          </p>

        </div>

      </div>

    </div>

    {/* ROW 2 */}
    <div className="grid grid-cols-[260px_1fr_360px] min-h-[158px] border-b border-[#D8D2C8]">

      {/* LEFT */}
      <div className="pt-[38px]">

        <p className="text-[17px] tracking-[-0.7px] font-[600] text-black">

          Tools

        </p>

      </div>

      {/* CENTER */}
      <div />

      {/* RIGHT */}
      <div className="pt-[38px]">

        <div className="flex flex-col gap-[7px]">

          <p className="text-[16px] tracking-[-0.45px] text-black font-[500] leading-none">
            Figma
          </p>

          <p className="text-[16px] tracking-[-0.45px] text-black font-[500] leading-none">
            Adobe Suite
          </p>

          <p className="text-[16px] tracking-[-0.45px] text-black font-[500] leading-none">
            Claude
          </p>

          <p className="text-[16px] tracking-[-0.45px] text-black font-[500] leading-none">
            Google Antigravity
          </p>

        </div>

      </div>

    </div>

    {/* ROW 3 */}
    <div className="grid grid-cols-[260px_1fr_360px] min-h-[158px] border-b border-[#D8D2C8]">

      {/* LEFT */}
      <div className="pt-[38px]">

        <p className="text-[17px] tracking-[-0.7px] font-[600] text-black">

          Interest

        </p>

      </div>

      {/* CENTER */}
      <div />

      {/* RIGHT */}
      <div className="pt-[38px]">

        <div className="flex flex-col gap-[7px]">

          <p className="text-[16px] tracking-[-0.45px] text-black font-[500] leading-none">
            Editing
          </p>

          <p className="text-[16px] tracking-[-0.45px] text-black font-[500] leading-none">
            Fitness
          </p>

          <p className="text-[16px] tracking-[-0.45px] text-black font-[500] leading-none">
            Brewing
          </p>

          <p className="text-[16px] tracking-[-0.45px] text-black font-[500] leading-none">
            Cinema
          </p>

        </div>

      </div>

    </div>

  </div>

</section>

{/* SIDE QUEST SECTION */}

<section
  ref={sideQuestRef}
  className={`relative z-10 mt-[3454px] w-full overflow-hidden
  transition-all duration-1000 ease-out
  ${
    showSideQuest
      ? "translate-y-0 opacity-100"
      : "translate-y-[60px] opacity-0"
  }`}
>

  {/* TITLE */}
  <div className="px-[28px] mb-[34px]">

    <p className="text-[20px] tracking-[-0.8px] font-[600] text-black">
      Side Quest
    </p>

  </div>

  {/* ROW */}
  <div className="relative overflow-hidden">

    {/* LEFT FADE */}
    <div className="absolute left-0 top-0 z-20 w-[120px] h-full bg-gradient-to-r from-[#FFF8EE] to-transparent pointer-events-none" />

    {/* RIGHT FADE */}
    <div className="absolute right-0 top-0 z-20 w-[120px] h-full bg-gradient-to-l from-[#FFF8EE] to-transparent pointer-events-none" />

    {/* TRACK */}
<div className="sidequest-track flex gap-[22px] w-max pl-[28px]">

  {[
    {
      video: "video1.mp4",
      title: "Mujhe Yeh Gaana Pasand Hai",
    },

    {
      video: "video2.mp4",
      title: "Dekho.mp4",
    },

    {
      video: "video3.mp4",
      title: "Chuppi.mp4",
    },

    {
      video: "video4.mp4",
      title: "Nasa Peeps",
    },

    {
      video: "video5.mp4",
      title: "Capture Kido",
    },

    {
      video: "video6.mp4",
      title: "Classical (Barqat)",
    },

    

    /* DUPLICATE FOR LOOP */

    {
      video: "video1.mp4",
      title: "Mujhe Yeh Gaana Pasand Hai",
    },

    {
      video: "video2.mp4",
      title: "Dekho.mp4",
    },

    {
      video: "video3.mp4",
      title: "Chuppi.mp4",
    },

    {
      video: "video4.mp4",
      title: "Nasa Peeps",
    },

    {
      video: "video5.mp4",
      title: "Capture Kido",
    },

    {
      video: "video6.mp4",
      title: "Classical (Barqat)",
    },

  ].map((item, index) => (

    <div
      key={index}
      className="group relative flex-shrink-0"
    >

      {/* VIDEO */}
     <div
  className="peer relative w-[290px] h-[190px] overflow-hidden bg-[#D9D9D9]"
  onMouseEnter={() => {
    setCursorVisible(true);
    setCursorText("Play");
  }}
  onMouseLeave={() => {
    setCursorVisible(false);
    setCursorText("");
  }}
  onClick={(e) => {

    const video = e.currentTarget.querySelector("video");

    video.muted = !video.muted;

  }}
>
       <video
  src={`/${item.video}`}
  autoPlay
  muted
  loop
  playsInline
  preload="auto"
  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
/>

        {/* PLAY BUTTON */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 peer-hover:opacity-100 transition-all duration-300 pointer-events-none">

          <div className="w-[74px] h-[74px] rounded-full bg-[#5F5F5F]/85 backdrop-blur-xl flex items-center justify-center shadow-[0_4px_20px_rgba(0,0,0,0.25)]">

            <p className="text-white text-[20px] tracking-[-0.7px] font-[500]">
              Play
            </p>

          </div>

        </div>

      </div>

      {/* TEXT */}
      <div className="mt-[10px]">

        <p className="text-[15px] tracking-[-0.4px] text-[#2332FF] font-[500]">
          {item.title}
        </p>

        <p className="mt-[5px] text-[13px] tracking-[-0.3px] text-[#2332FF]">
          @Swapnilmaybe
        </p>

      </div>

    </div>

  ))}
  </div>

</div>

</section>

{/* WHAT PEOPLE SAY SECTION */}

<section className="relative z-20 mt-[160px] w-full overflow-hidden bg-[#FFF8EE] px-0 pb-[120px]">
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.9 }}
    className="flex flex-col items-center pt-[48px]"
  >
    <div className="flex h-[60px] w-[385px] items-center justify-center rounded-[18px] border border-[#2332FF]/60">
      <p className="text-[24px] font-[600] tracking-[-0.8px] text-black">
        What people say!
      </p>
    </div>

    <div className="mt-[36px] w-full max-w-none">
      <StaggerTestimonials />
    </div>
  </motion.div>
</section>

<section
  ref={footerRef}
  className={`absolute top-[4892px] left-0 z-30 w-full
  transition-all duration-1000 ease-out
  ${showFooter ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[60px]"}`}
>
  
  {/* LEFT — Hello + Let's Connect */}
  <div className="absolute left-[10px] top-[40px]">
    <h1 className="text-[62px] leading-[58px] tracking-[-4px] font-[500] text-black">
      Hello!
    </h1>
    <h1 className="text-[62px] leading-[58px] tracking-[-4px] font-[500] mt-[6px]">
      <span className="text-[#2332FF]">Let's Connect.</span>
    </h1>
  </div>

  {/* SOCIAL ICONS — same as hero */}
  <div className="absolute left-[10px] top-[260px] flex flex-col gap-[20px]">
    <p className="text-[18px] font-[400] tracking-[-1px] text-black hover:text-[#2332FF] cursor-pointer leading-none">Bē</p>
    <LinkedinLogo size={20} weight="light" className="text-black hover:text-[#2332FF] cursor-pointer" />
    <InstagramLogo size={20} weight="light" className="text-black hover:text-[#2332FF] cursor-pointer" />
    <WhatsappLogo size={20} weight="light" className="text-black hover:text-[#2332FF] cursor-pointer" />
  </div>

  {/* BOTTOM LABELS — same as hero */}
  <div className="absolute left-[10px] top-[490px] w-[255px]">
    <div className="pb-[12px] border-b border-[#CFC7BC]">
      <p className="text-[14px] font-[500] tracking-[-0.2px] text-black leading-none">Aspiring Product Designer</p>
    </div>
    <div className="py-[12px] border-b border-[#CFC7BC]">
      <p className="text-[14px] font-[500] tracking-[-0.2px] text-black leading-none">UI/UX Designer</p>
    </div>
    <div className="py-[12px] border-b border-[#CFC7BC]">
      <p className="text-[14px] font-[500] tracking-[-0.2px] text-black leading-none">Graphic Designer</p>
    </div>
    <div className="pt-[12px]">
      <p className="text-[14px] font-[500] tracking-[-0.2px] text-black leading-none">Editor</p>
    </div>
  </div>

</section>
{/* RIGHT HERO SECTION */}

<section className="absolute right-[72px] top-[4932px] z-30 w-[320px]">

  {/* AVAILABILITY */}
  <div className="flex items-center gap-[10px]">

    <div className="w-[8px] h-[8px] rounded-full bg-[#32D74B]" />

    <p className="text-[15px] text-black font-[500] tracking-[-0.4px]">
      Available for work
    </p>

  </div>

  {/* IMAGE */}
  <div className="mt-[22px] ml-[148px] w-[220px] h-[260px] overflow-hidden flex flex-col items-end">

    <img
      src={myselfImage.src}
      alt="myself"
      className="w-full h-full object-cover"
    />

  </div>


{/* BLUE TEXT */}
<div className="mt-[18px] mr-[-44px] flex flex-col items-end">

  <p className="text-[17px] leading-[28px] tracking-[-0.6px] text-[#2332FF] font-[500]">

    UI/UX Designer

  </p>

  <p className="text-[17px] leading-[28px] tracking-[-0.6px] text-[#2332FF] font-[500]">

    Based In Dehradun

  </p>

  <p className="text-[17px] leading-[28px] tracking-[-0.6px] text-[#2332FF] font-[500]">

    2026

  </p>

</div>
</section>

  {/* FOOTER BOTTOM BAR */}
<section className="absolute top-[5588px] left-0 z-30 w-full">

  <div className="grid grid-cols-[420px_1fr_420px] h-[52px]">

    {/* LEFT — empty */}
    <div className="border-r border-[#D8D2C8]" />

    {/* CENTER — Created by + All rights reserved */}
    <div className="flex items-center justify-center gap-[360px] border-r border-[#D8D2C8]">
      <p className="text-[13px] font-[500] text-black">
        Created by{" "}
        <span className="text-[#2332FF] font-[600]">Swapnil</span>
      </p>
      <p className="text-[13px] font-[500] text-black">
        © 2026 All rights reserved
      </p>
    </div>

    {/* RIGHT — Email + Phone + © */}
    <div className="flex items-center justify-between px-[10px]">
      <p className="text-[13px] font-[500] text-black">swapnilv868@gmail.com</p>
      <p className="text-[13px] font-[500] text-black">8799937225</p>
      <p className="text-[13px] font-[500] text-black">© 2026</p>
    </div>

  </div>

</section>



    </main>

  );
}
