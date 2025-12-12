import styled, { keyframes } from "styled-components";

const scroll = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); } 
  /* Moves halfway because we will duplicate content x2. 
     If we used -100% it would run out of items before looping. 
     With 2 sets, moving -50% (width of 1 set) seamlessly loops to the start of the 2nd set (which looks like start of 1st). */
`;

export const ProjectContainer = styled.section`
  grid-column: 1/ 13;
  width: 100%;
  align-self: center;
  /* overflow hidden handled by marquee component */
  
  @media screen and (max-width: 720px) {
    grid-column: 1 / 7;
  }
`;

export const Carasoul = styled.div`
  grid-column: 1/13;
  display: flex;
  justify-content: center;
  gap: 1rem;

  button {
    all: unset;
    cursor: pointer;
    padding: 0.5rem;
  }

  svg {
    width: 60px;
  }
  @media screen and (max-width: 720px) {
    grid-column: 1 / 7;
  }
`;
