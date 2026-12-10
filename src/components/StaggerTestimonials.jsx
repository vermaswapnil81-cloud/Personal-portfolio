"use client";

import { useEffect, useRef, useState } from "react";
import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { motion } from "framer-motion";

const testimonials = [
  {
    id: 1,
    initials: "LS",
    text: "Swapnil has that rare mix of curiosity and taste. He questions ideas and makes the process feel effortless.",
    by: "Lakshay Saini — Batchmate @ DITU",
  },
  {
    id: 2,
    initials: "BM",
    text: "He exhibits dedication and commitment in his work. His thoughtful approach makes every collaboration meaningful.",
    by: "Bhishti Mondal — VP @ NRI FT",
  },
  {
    id: 3,
    initials: "PK",
    text: "Swapnil has a great eye for detail and a calm, thoughtful way of working that makes collaboration easy.",
    by: "Prajal Kashyap — Designing @ Samsung",
  },
  {
    id: 4,
    initials: "WM",
    text: "He is sincere and driven, always pushing his ideas to be more refined and meaningful.",
    by: "Wrircha Mishra — HOD UXD, MITID",
  },
  {
    id: 5,
    initials: "AR",
    text: "His visual thinking and attention to detail make every project feel polished and intentional.",
    by: "Anurag Rawat — Creative Collaborator",
  },
];

function TestimonialCard({
  testimonial,
  position,
  cardSize,
  handleMove,
  isWrapping,
  isMoving,
}) {
  const isCenter = position === 0;
  const distance = Math.abs(position);

  return (
    <div
      className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2"
      style={{
        width: cardSize,
        height: cardSize,
      }}
    >
      <motion.article
        onClick={() => !isMoving && handleMove(position)}
        initial={false}
        animate={{
          x: (cardSize / 1.05) * position,
          y: isCenter ? -50 : distance % 2 ? 8 : -22,
          rotate: isCenter ? 0 : distance % 2 ? 2.5 : -2.5,
          opacity: isWrapping ? 0 : 1,
        }}
        transition={
          isWrapping
            ? { duration: 0 }
            : {
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }
        }
        className={`relative h-full w-full cursor-pointer border-2 p-[28px] will-change-transform ${
          isCenter
            ? "z-20 border-[#2332FF] bg-[#2332FF] text-white shadow-[0_8px_0_4px_#D8D2C8]"
            : "z-10 border-[#D8D2C8] bg-[#F0EBE3] text-black hover:border-[#2332FF]"
        }`}
        style={{
          clipPath:
            "polygon(50px 0%, calc(100% - 50px) 0%, 100% 50px, 100% 100%, calc(100% - 50px) 100%, 50px 100%, 0 100%, 0 0)",
        }}
      >
        <span
          className={`absolute right-[-2px] top-[48px] block h-[2px] w-[71px] rotate-45 ${
            isCenter ? "bg-white/40" : "bg-[#D8D2C8]"
          }`}
        />

        <div
          className={`flex h-[56px] w-[48px] items-center justify-center text-[13px] font-[600] ${
            isCenter ? "bg-white/20" : "bg-black/[0.06]"
          }`}
        >
          {testimonial.initials}
        </div>

        <h3 className="mt-[28px] text-[18px] font-[600] leading-[22px] tracking-[-0.6px]">
          “{testimonial.text}”
        </h3>

        <p
          className={`absolute bottom-[28px] left-[28px] right-[28px] text-[11px] font-[600] uppercase tracking-[0.1px] ${
            isCenter ? "text-white/75" : "text-[#77716A]"
          }`}
        >
          {testimonial.by}
        </p>
      </motion.article>
    </div>
  );
}

export default function StaggerTestimonials() {
  const [cardSize, setCardSize] = useState(330);
  const [items, setItems] = useState(testimonials);
  const [wrappingIds, setWrappingIds] = useState([]);
  const [isMoving, setIsMoving] = useState(false);
  const moveTimer = useRef(null);

  useEffect(() => {
    const updateSize = () => {
      setCardSize(window.innerWidth < 640 ? 280 : 330);
    };

    updateSize();
    window.addEventListener("resize", updateSize);

    return () => {
      window.removeEventListener("resize", updateSize);

      if (moveTimer.current) {
        clearTimeout(moveTimer.current);
      }
    };
  }, []);

  const handleMove = (steps) => {
    if (isMoving || steps === 0) return;

    const nextItems = [...items];
    const movedIds = [];

    if (steps > 0) {
      for (let i = 0; i < steps; i++) {
        const firstItem = nextItems.shift();

        if (firstItem) {
          movedIds.push(firstItem.id);
          nextItems.push(firstItem);
        }
      }
    } else {
      for (let i = 0; i > steps; i--) {
        const lastItem = nextItems.pop();

        if (lastItem) {
          movedIds.push(lastItem.id);
          nextItems.unshift(lastItem);
        }
      }
    }

    setWrappingIds(movedIds);
    setItems(nextItems);
    setIsMoving(true);

    moveTimer.current = setTimeout(() => {
      setWrappingIds([]);
      setIsMoving(false);
    }, 550);
  };

  return (
    <div className="w-full">
      <div className="relative h-[540px] w-full overflow-hidden">
        {items.map((testimonial, index) => {
          const position = index - Math.floor(items.length / 2);

          return (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              position={position}
              cardSize={cardSize}
              handleMove={handleMove}
              isWrapping={wrappingIds.includes(testimonial.id)}
              isMoving={isMoving}
            />
          );
        })}
      </div>

      <div className="mt-[36px] flex justify-center gap-[12px]">
        <button
          onClick={() => handleMove(-1)}
          disabled={isMoving}
          aria-label="Previous testimonial"
          className="flex h-[48px] w-[48px] items-center justify-center border border-[#D8D2C8] bg-[#FFF8EE] text-black transition-colors hover:bg-[#2332FF] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CaretLeft size={24} />
        </button>

        <button
          onClick={() => handleMove(1)}
          disabled={isMoving}
          aria-label="Next testimonial"
          className="flex h-[48px] w-[48px] items-center justify-center border border-[#D8D2C8] bg-[#FFF8EE] text-black transition-colors hover:bg-[#2332FF] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CaretRight size={24} />
        </button>
      </div>
    </div>
  );
}