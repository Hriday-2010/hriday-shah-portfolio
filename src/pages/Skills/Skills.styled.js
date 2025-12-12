import styled, { keyframes } from "styled-components";
import { blue, typeScale } from "../../utils";

const scroll = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); } 
`;

export const SkillsPageWrapper = styled.section`
  grid-column: 2/ 13;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 4rem;
  padding-bottom: 8rem;
  
  @media screen and (max-width: 720px) {
    grid-column: 1 / 7;
    padding-inline: 1rem;
  }
`;

export const SectionTitle = styled.h3`
    font-size: ${typeScale.headline};
    color: ${blue["80"]};
    margin: 0;
    margin-bottom: 2rem;
    padding-left: 0;
    
    @media screen and (max-width: 720px) {
        font-size: ${typeScale.title};
        padding-left: 0;
        text-align: center;
    }
`;


/* --- MARQUEE --- */
export const MarqueeContainer = styled.div`
  width: 100%;
  overflow: hidden;
  mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);

  .track {
    display: flex;
    width: max-content;
    gap: 4rem;
    padding-block: 2rem;
    animation: ${scroll} 40s linear infinite;

    &:hover {
      animation-play-state: paused;
    }
  }
`;

export const SkillItem = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    color: ${props => props.color || "white"};
    transition: transform 0.2s ease;
    
    svg {
        font-size: 4rem;
        filter: drop-shadow(0 0 10px ${props => props.color}40); /* subtle glow */
    }
    span {
        font-family: 'Roboto Mono', monospace;
        font-size: ${typeScale.helperText};
    }
    
    &:hover {
        transform: scale(1.1);
        svg {
            filter: drop-shadow(0 0 20px ${props => props.color}80);
        }
    }
`;


/* --- CERTIFICATIONS --- */
export const CertGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
    padding-inline: 4rem;
    
    @media screen and (max-width: 720px) {
        padding-inline: 0;
        grid-template-columns: 1fr;
    }
`;

export const CertCard = styled.div`
    background: #1f1f1f;
    border: 1px solid ${blue["20"]};
    border-radius: 1rem;
    padding: 2rem;
    transition: all 0.3s ease;
    cursor: default;
    position: relative;
    overflow: hidden;
    
    /* Fixed width for scrolling */
    width: 350px;
    flex-shrink: 0;
    
    &:hover {
        transform: translateY(-5px);
        border-color: ${blue["60"]};
        box-shadow: 0 10px 20px -10px ${blue["60"]};
    }
    
    &::before {
        content: "";
        position: absolute;
        top: 0; left: 0; right: 0; bottom: 0;
        background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, transparent 100%);
        pointer-events: none;
    }
    
    h4 {
        margin: 0;
        font-size: ${typeScale.subtitle};
        color: white;
        margin-bottom: 0.5rem;
    }
    
    .issuer {
        color: ${blue["70"]};
        font-family: 'Roboto Mono', monospace;
        font-size: ${typeScale.paragraph};
        margin-bottom: 1rem;
        display: block;
    }
    
    p {
        color: #aaa;
        font-size: ${typeScale.paragraph};
        line-height: 1.5;
    }
`;
