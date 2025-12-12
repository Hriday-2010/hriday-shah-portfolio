import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";
import gsap from "gsap";
import { AiOutlineArrowLeft, AiOutlineArrowRight } from "react-icons/ai";
import { blue } from "../../utils";

const Wrapper = styled.div`
  width: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const MarqueeTrack = styled.div`
  width: 100%;
  overflow: hidden;
  position: relative;
  display: flex;
  mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);

  .inner-track {
    display: flex;
    gap: 4rem; /* Gap between items */
    padding-block: 2rem;
    width: max-content;
    will-change: transform;
  }
`;

const Controls = styled.div`
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 0.5rem;

  button {
    background: transparent;
    border: 1px solid rgba(255, 255, 255, 0.1);
    color: rgba(255, 255, 255, 0.5);
    width: 50px;
    height: 50px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover {
      border-color: ${blue["50"]};
      color: ${blue["50"]};
      background: rgba(255, 255, 255, 0.05);
      transform: scale(1.1);
    }
    
    &:active {
        transform: scale(0.95);
    }
  }
`;

export const InteractiveMarquee = ({ children, speed = 1 }) => {
    const containerRef = useRef();
    const innerRef = useRef();
    const timeline = useRef();
    const [isHovered, setIsHovered] = useState(false);

    useEffect(() => {
        // Clone children to ensure seamless loop
        // Note: Children must be static or passed as array for this to work best
        // But since we render children inside, we rely on the parent to pass enough content
        // Actually, for a seamless GSAP loop, we usually need 2 sets of content.
        // Let's assume the parent passes content that ALREADY includes duplicates?
        // Or we should handle duplication here? 
        // FOR SAFETY: Parent should pass mapped items. We will duplicate them here visually
        // by rendering children twice if single set, or just use what is passed.
        // Better approach: The parent passes standard items, we render them twice here.

    }, []);

    // GSAP Horizontal Loop Logic
    useEffect(() => {
        const el = innerRef.current;
        if (!el) return;

        // Calculate total width of one set of items
        // This is tricky if children are not uniform or if we rely on React rendering.
        // A simpler approach for the "Marquee" loop with GSAP:
        // Move -50% if we have 2 sets.

        // Let's use a simple tween for now that resets
        // We assume the inner track has 2 identical sets of items.
        // The width of the inner track will be 2 * content_width.
        // We tween from x: 0 to x: -50%.

        const ctx = gsap.context(() => {
            const totalWidth = el.scrollWidth;
            const halfWidth = totalWidth / 2;

            // Setup infinite loop
            timeline.current = gsap.to(el, {
                x: -halfWidth,
                duration: 40 / speed, // Base duration adjustment
                ease: "none",
                repeat: -1,
                modifiers: {
                    x: gsap.utils.unitize(x => parseFloat(x) % halfWidth) // Loop resetting logic handled by tween repeat usually
                    // Simple repeat of -50% works if structure is perfect.
                }
            });

        }, containerRef);

        return () => ctx.revert();
    }, [speed]);


    const handleLookLeft = () => {
        // Reverse or speed backward
        if (timeline.current) {
            gsap.to(timeline.current, { timeScale: -2.5, duration: 0.5 });
        }
    };

    const handleLookRight = () => {
        // Speed forward
        if (timeline.current) {
            gsap.to(timeline.current, { timeScale: 2.5, duration: 0.5 });
        }
    };

    const handleReset = () => {
        // Return to normal speed (forward 1)
        if (timeline.current) {
            gsap.to(timeline.current, { timeScale: 1, duration: 0.5 });
        }
    };

    return (
        <Wrapper ref={containerRef}>
            <MarqueeTrack>
                <div className="inner-track" ref={innerRef}>
                    {children}
                    {/* We effectively expect children to be "One Set". 
                We will render it twice to ensure loop. 
                Wait, if we render children twice here, React list keys might clash if not handled.
                Let's TRUST THE PARENT to provide the double-list for now to avoid React Key issues,
                OR we clone element with new keys. 
                
                Actually, standard CSS marquee pattern in this codebase was:
                Parent maps items TWICE.
                So `children` passed here is ALREADY 2x items.
                So we just render `children`.
            */}
                    {/* Wait, if parent passes 2 sets, we just render children. */}
                </div>
            </MarqueeTrack>

            <Controls>
                <button
                    onMouseDown={handleLookLeft}
                    onMouseUp={handleReset}
                    onMouseLeave={handleReset}
                    onTouchStart={handleLookLeft}
                    onTouchEnd={handleReset}
                    aria-label="Scroll Left"
                >
                    <AiOutlineArrowLeft size={20} />
                </button>
                <button
                    onMouseDown={handleLookRight}
                    onMouseUp={handleReset}
                    onMouseLeave={handleReset}
                    onTouchStart={handleLookRight}
                    onTouchEnd={handleReset}
                    aria-label="Scroll Right"
                >
                    <AiOutlineArrowRight size={20} />
                </button>
            </Controls>
        </Wrapper>
    );
}; // End of component
