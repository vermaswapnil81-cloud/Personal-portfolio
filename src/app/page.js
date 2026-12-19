"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { InstagramLogo } from "@phosphor-icons/react/dist/csr/InstagramLogo";
import { LinkedinLogo } from "@phosphor-icons/react/dist/csr/LinkedinLogo";
import { WhatsappLogo } from "@phosphor-icons/react/dist/csr/WhatsappLogo";
import { BehanceLogo } from "@phosphor-icons/react/dist/csr/BehanceLogo";
import { ArrowUpRight } from "@phosphor-icons/react/dist/csr/ArrowUpRight";
import { ArrowDown } from "@phosphor-icons/react/dist/csr/ArrowDown";
import { Play } from "@phosphor-icons/react/dist/csr/Play";
import { X } from "@phosphor-icons/react/dist/csr/X";
import AskDonna from "../components/AskDonna";
import portrait from "./footer-portrait.png";
import Testimonials from "../components/StaggerTestimonials";

const footerEmail = "swapnilv868@gmail.com";
const gmailCompose = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(footerEmail)}`;
const projects = [
  [
    "Zest",
    "zest",
    "Voice interaction · Mobile",
    "Cook hands-free with Sira, a voice assistant that guides you through a recipe while your hands are busy.",
    "https://www.behance.net/gallery/260151293/ZEST-Smart-Cooking-Assistant",
  ],
  [
    "Remmit",
    "remmit",
    "Product design · Web",
    "A shared workspace where freelancers and clients agree on scope, approve milestones and track invoices.",
    "https://remitfreelance.figma.site/",
  ],
  [
    "Cowbell Keystone Trading",
    "cowbell",
    "Client work · Design & development",
    "An Irish trading company’s website, connecting industrial buyers with materials, equipment and service enquiries.",
    "https://cbtrading.ie/",
  ],
];
const films = [
  "Under the lights",
  "Keh Rahe",
  "Behind the camera",
  "Over the hills",
  "Holi",
];
const socials = [
  ["Behance", "https://www.behance.net/swapnil1105", BehanceLogo],
  ["LinkedIn", "https://www.linkedin.com/in/swapnil-verma11/", LinkedinLogo],
  [
    "Instagram",
    "https://www.instagram.com/swapnilmaybe?cnvx=eXA0MzZ2azU2dGl0",
    InstagramLogo,
  ],
  ["WhatsApp", "https://wa.me/918799937225?s=t", WhatsappLogo],
];

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      minute: "2-digit",
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const timer = setInterval(tick, 15000);
    return () => clearInterval(timer);
  }, []);
  return <small>{time} IST</small>;
}

function Bookend({ end = false }) {
  const email = end ? footerEmail : "workwithswapnil1105@gmail.com";
  const Tag = end ? "footer" : "section";
  const Heading = end ? "h2" : "h1";
  return (
    <Tag className="book" id={end ? "contact" : "home"}>
      <Heading>
        Hello!
        <br />
        <span>I’m Swapnil.</span>
      </Heading>
      {!end && (
        <div className="intro">
          <p>
            <span>UI/UX and Aspiring product designer</span> creating
            story-driven experiences across interfaces, motion,{" "}
            <br className="wide-break" />
            and digital media.
          </p>
          <a
            className="resume"
            href="/Resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Résumé <ArrowUpRight />
          </a>
        </div>
      )}
      <div className="profile">
        <p>
          <i aria-hidden="true" />
          Available for work
        </p>
        <Image
          src={portrait}
          alt={end ? "Swapnil with dogs by the roadside" : "Swapnil Verma"}
          width={320}
          height={330}
          priority={!end}
          unoptimized
        />
        <span>
          UI/UX Designer
          <br />
          Based in Dehradun
          <br />
          2026
        </span>
      </div>
      {!end && <AskDonna />}
      <div className="socials">
        {socials.map(([name, url, Icon]) => (
          <a
            key={name}
            aria-label={name}
            title={name}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon size={25} weight="light" aria-hidden="true" />
          </a>
        ))}
      </div>
      {end && (
        <a
          className="ticker"
          href={gmailCompose}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Let’s work together — compose an email in Gmail"
          title={`Open Gmail to email ${footerEmail}`}
        >
          <div aria-hidden="true">
            {Array.from({ length: 8 }, (_, i) => (
              <b key={i}>
                LET’S WORK <i />
              </b>
            ))}
          </div>
        </a>
      )}
      <ul className="roles">
        {[
          "Aspiring Product Designer",
          "UI/UX Designer",
          "Brand Identity",
          "Editor",
        ].map((role) => (
          <li key={role}>{role}</li>
        ))}
      </ul>
      {end ? (
        <div className="credits">
          <a href="#home">
            Created by <span>Swapnil</span>
          </a>
          <p>2026 All rights reserved</p>
        </div>
      ) : (
        <a className="explore" href="#featured-work">
          Scroll to Explore <ArrowDown size={22} />
        </a>
      )}
      <div className="details">
        <div>
          <a href={`mailto:${email}`}>{email}</a>
          <br />
          <a href="tel:+918799937225">8799937225</a>
        </div>
        © 2026
      </div>
    </Tag>
  );
}

function Work() {
  return (
    <section id="featured-work" className="section">
      <h2>
        Featured Work<span>[3]</span>
      </h2>
      <p className="work-note">
        A glimpse into the UX solutions I’ve designed — research-driven,
        user-focused, and purposeful.
      </p>
      <div className="projects">
        {projects.map(([name, slug, type, description, url]) => (
          <a key={name} href={url} target="_blank" rel="noreferrer">
            <div className="art">
              <Image
                src={`/projects/${slug}.webp`}
                alt=""
                fill
                unoptimized
                className={slug}
              />
            </div>
            <h3>
              {name}
              <ArrowUpRight />
            </h3>
            <span>{type}</span>
            <p className="sr-only">{description}</p>
          </a>
        ))}
      </div>
      <button className="coming-soon" type="button" disabled>
        Coming Soon
        <svg aria-hidden="true" viewBox="0 0 40 12" fill="none">
          <path d="M0 6h39m-6-5 6 5-6 5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
    </section>
  );
}

function SideQuest() {
  const [clip, setClip] = useState(null);
  const modal = useRef(null);
  const rail = useRef(null);
  function move(direction) {
    const el = rail.current;
    el.scrollBy({
      left:
        direction *
        (el.children[1].offsetLeft - el.firstElementChild.offsetLeft),
    });
  }
  return (
    <section id="side-quest" className="section">
      <div className="row">
        <h2>Side Quest</h2>
        <div className="controls">
          <button aria-label="Previous film" onClick={() => move(-1)}>
            ←
          </button>
          <button aria-label="Next film" onClick={() => move(1)}>
            →
          </button>
        </div>
      </div>
      <div className="films" ref={rail}>
        {films.map((name, i) => (
          <button
            key={name}
            onClick={() => {
              setClip(i);
              modal.current.showModal();
            }}
          >
            <div>
              <Image
                unoptimized
                loading="lazy"
                src={"/films/" + (i + 1) + ".webp"}
                width={600}
                height={340}
                alt=""
              />
              <Play weight="fill" />
            </div>
            {name}
            <br />
            @swapnilmaybe
          </button>
        ))}
      </div>
      <dialog
        ref={modal}
        aria-label={films[clip] || "Film"}
        onClose={() => setClip(null)}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <button aria-label="Close film" onClick={() => modal.current.close()}>
          <X size={24} />
        </button>
        {clip !== null && (
          <video
            controls
            playsInline
            autoPlay
            src={"/films/" + (clip + 1) + ".mp4"}
          />
        )}
      </dialog>
    </section>
  );
}

function useSectionReveals() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const targets = document.querySelectorAll(
      ".section h2, .projects a, .statement, .space-note, #who-am-i blockquote, dl > div, .films, .quote-intro, footer .profile",
    );
    const active = new Set();
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (motion.matches || target.matches(":focus-within")) continue;
        const animation = target.animate(
          [
            { opacity: 0, transform: "translateY(24px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 720, easing: "cubic-bezier(.2,.7,.2,1)" },
        );
        active.add(animation);
        animation.onfinish = () => active.delete(animation);
      }
    });
    function reset() {
      observer.disconnect();
      active.forEach((a) => a.cancel());
      active.clear();
      if (!motion.matches)
        targets.forEach((el) => {
          if (el.getBoundingClientRect().top >= window.innerHeight)
            observer.observe(el);
        });
    }
    reset();
    motion.addEventListener("change", reset);
    return () => {
      motion.removeEventListener("change", reset);
      observer.disconnect();
      active.forEach((a) => a.cancel());
    };
  }, []);
}

export default function Home() {
  useSectionReveals();
  return (
    <>
      <header>
        <a href="#home">SWAPNIL VERMA.</a>
        <nav>
          <a href="#home">Home</a>
          <a href="#who-am-i">About</a>
          <a href="#featured-work">Work</a>
          <a href="#side-quest">Side Quest</a>
        </nav>
        <Clock />
        <a href="#contact">LET’S WORK</a>
      </header>
      <main>
        <Bookend />
        <Work />
        <section id="who-am-i" className="section">
          <h2>Who am I</h2>
          <p className="statement">
            <span>
              My personality is essentially a stack of visual obsessions.
            </span>{" "}
            Outside of design, I’m usually capturing people through my lens or
            getting lost in films and series with beautiful storytelling.
          </p>
          <blockquote>
            “Design is the art of noticing stories before others do.”
            <br />
            <span>— Swapnil Verma</span>
          </blockquote>
          <h2>My Space</h2>
          <p className="space-note">
            Here’s a glimpse into my creative world,{" "}
            <span>
              where design, storytelling, and visuals come together to create
              impactful experiences.
            </span>
          </p>
          <dl>
            {[
              [
                "Expertise",
                "UI/UX Design · User Research · Prototyping · Visual Storytelling",
              ],
              ["Tools", "Figma · Adobe Suite · Claude · Google Antigravity"],
              ["Interests", "Editing · Films · Brewing · Cinema"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  {value.split(" · ").map((item) => (
                    <div key={item}>{item}</div>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </section>
        <SideQuest />
        <Testimonials />
      </main>
      <Bookend end />
    </>
  );
}
