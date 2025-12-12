import React, { useEffect, useRef } from "react";

export const Cat = (props) => {
    const cat = useRef();
    const happyEyes = [useRef(), useRef()];
    const blushes = [useRef(), useRef()];

    const hover = (state) => {
        blushes.forEach((blush) => {
            if (blush.current) blush.current.style.opacity = state === "enter" ? "1" : "0";
        });

        happyEyes.forEach((eye) => {
            if (eye.current) eye.current.style.opacity = state === "enter" ? "1" : "0";
        });

        [document.getElementById("cat_eye_1"), document.getElementById("cat_eye_2")].forEach(
            (eye) => {
                if (eye) eye.style.opacity = state !== "enter" ? "1" : "0";
            }
        );
    };

    useEffect(() => {
        const handleMouseMove = (e) => {
            const mouseX = e.clientX;
            const mouseY = e.clientY;
            const rekt = document?.getElementById("cat")?.getBoundingClientRect();
            if (!rekt) return;

            const anchorX = rekt.left + rekt.width / 2;
            const anchorY = rekt.top + rekt.height / 2;

            const deltaX = mouseX - anchorX;
            const deltaY = mouseY - anchorY;

            // Calculate distance and angle
            const angle = Math.atan2(deltaY, deltaX);
            const dist = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

            // Limit the movement radius to keep pupils inside
            const maxDist = 6;
            const constrainedDist = Math.min(dist * 0.05, maxDist);

            const moveX = Math.cos(angle) * constrainedDist;
            const moveY = Math.sin(angle) * constrainedDist;

            [
                document.getElementById("cat_eye_1"),
                document.getElementById("cat_eye_2"),
            ].forEach((eye) => {
                if (eye) eye.style.transform = `translateX(${moveX}px) translateY(${moveY}px)`;
            });
        };

        document.addEventListener("mousemove", handleMouseMove);

        // Initial states
        blushes.forEach((blush) => {
            if (blush.current) {
                blush.current.style.opacity = "0";
                blush.current.style.transition = "all 0.15s ease";
            }
        });

        happyEyes.forEach((eye) => {
            if (eye.current) {
                eye.current.style.opacity = "0";
                eye.current.style.transition = "all 0.15s ease";
            }
        });

        [document.getElementById("cat_eye_1"), document.getElementById("cat_eye_2")].forEach(
            (eye) => {
                if (eye) eye.style.transition = "opacity 0.15s ease";
            }
        );

        return () => {
            document.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    return (
        <div
            id="cat"
            style={{ width: "90px", cursor: "pointer", marginTop: "10px" }}
            ref={cat}
            onMouseEnter={() => hover("enter")}
            onMouseLeave={() => hover("leave")}
        >
            <svg
                viewBox="0 0 240 280"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                {...props}
                style={{ pointerEvents: "none" }}
            >
                {/* -- TAIL -- */}
                {/* Curved tail peeking out from behind - adjusted for new body */}
                <path
                    d="M50 220 Q20 230 20 200 Q20 160 50 180"
                    stroke="#2C2C2C"
                    strokeWidth="20"
                    strokeLinecap="round"
                    fill="none"
                />
                <path
                    d="M50 220 Q20 230 20 200 Q20 160 50 180"
                    stroke="#FFF"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray="0 30"
                />

                {/* -- BODY -- */}
                {/* V-Shape / Elegant Sitting Body */}
                {/* Starts wide at neck (around 140y), tapers down, curved bottom */}
                <path
                    d="M80 140 Q117 140 154 140 L165 240 Q117 260 69 240 Z"
                    fill="#2C2C2C"
                    stroke="#2C2C2C"
                    strokeWidth="20"
                    strokeLinejoin="round"
                />

                {/* Stomach Patch (White) - Tapered V */}
                <path
                    d="M95 150 Q117 150 139 150 L135 230 Q117 240 99 230 Z"
                    fill="#FFF"
                />

                {/* -- ARMS/HANDS (Front Legs) -- */}
                {/* Left Arm - Slightly adjusted position */}
                <path d="M75 180 Q65 210 85 230" stroke="#2C2C2C" strokeWidth="20" strokeLinecap="round" fill="none" />
                <circle cx="85" cy="230" r="11" fill="#FFF" />
                <path d="M80 230 L80 235 M85 230 L85 235 M90 230 L90 235" stroke="#2C2C2C" strokeWidth="2" strokeLinecap="round" />

                {/* Right Arm */}
                <path d="M159 180 Q169 210 149 230" stroke="#2C2C2C" strokeWidth="20" strokeLinecap="round" fill="none" />
                <circle cx="149" cy="230" r="11" fill="#FFF" />
                <path d="M144 230 L144 235 M149 230 L149 235 M154 230 L154 235" stroke="#2C2C2C" strokeWidth="2" strokeLinecap="round" />


                {/* -- HEAD (Unchanged) -- */}
                <circle cx="117" cy="100" r="75" fill="#2C2C2C" />

                {/* Ears */}
                <path d="M50 50 L40 10 L90 40 Z" fill="#2C2C2C" />
                <path d="M184 50 L194 10 L144 40 Z" fill="#2C2C2C" />

                {/* Inner Ears (Pink) */}
                <path d="M55 45 L48 20 L80 43 Z" fill="#FDB0D1" />
                <path d="M179 45 L186 20 L154 43 Z" fill="#FDB0D1" />

                {/* Eyes Background (Whites) */}
                <circle cx="85" cy="90" r="22" fill="#FFF" />
                <circle cx="149" cy="90" r="22" fill="#FFF" />

                {/* Moving Eyes (Green Iris + Pupil) */}
                <g id="cat_eye_1">
                    <circle cx="85" cy="90" r="14" fill="#65D862" />
                    <circle cx="85" cy="90" r="6" fill="#000" />
                    <circle cx="88" cy="87" r="2" fill="#FFF" />
                </g>
                <g id="cat_eye_2">
                    <circle cx="149" cy="90" r="14" fill="#65D862" />
                    <circle cx="149" cy="90" r="6" fill="#000" />
                    <circle cx="152" cy="87" r="2" fill="#FFF" />
                </g>

                {/* Happy Eyes (Closed) */}
                <path
                    d="M70 90 Q85 75 100 90"
                    stroke="#2C2C2C"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                    ref={happyEyes[0]}
                />
                <path
                    d="M134 90 Q149 75 164 90"
                    stroke="#2C2C2C"
                    strokeWidth="6"
                    fill="none"
                    strokeLinecap="round"
                    ref={happyEyes[1]}
                />

                {/* Nose */}
                <path d="M107 120 L127 120 L117 132 Z" fill="#FFA07A" />

                {/* Mouth Lines */}
                <path d="M117 132 Q100 145 90 132" stroke="#FFF" strokeWidth="3" fill="none" />
                <path d="M117 132 Q134 145 144 132" stroke="#FFF" strokeWidth="3" fill="none" />

                {/* Whiskers Left */}
                <line x1="50" y1="115" x2="10" y2="105" stroke="#FFF" strokeWidth="2" />
                <line x1="50" y1="125" x2="10" y2="125" stroke="#FFF" strokeWidth="2" />
                <line x1="50" y1="135" x2="10" y2="145" stroke="#FFF" strokeWidth="2" />

                {/* Whiskers Right */}
                <line x1="184" y1="115" x2="224" y2="105" stroke="#FFF" strokeWidth="2" />
                <line x1="184" y1="125" x2="224" y2="125" stroke="#FFF" strokeWidth="2" />
                <line x1="184" y1="135" x2="224" y2="145" stroke="#FFF" strokeWidth="2" />

                {/* Blushes */}
                <ellipse
                    cx="65"
                    cy="115"
                    rx="12"
                    ry="6"
                    fill="#FDB0D1"
                    ref={blushes[0]}
                    style={{ mixBlendMode: "lighten" }}
                />
                <ellipse
                    cx="169"
                    cy="115"
                    rx="12"
                    ry="6"
                    fill="#FDB0D1"
                    ref={blushes[1]}
                    style={{ mixBlendMode: "lighten" }}
                />

            </svg>
        </div>
    );
};
