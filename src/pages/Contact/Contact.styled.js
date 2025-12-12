import styled from "styled-components";
import { Button } from "../../components/form";

export const ContactWrapper = styled.section`
  grid-column: 2/ 13;
  display: grid;
  grid-template-columns: repeat(11, 1fr);
  grid-gap: 1rem;
  padding-bottom: 10rem; /* Space for fixed bottom navbar */
  .buttons {
    display: flex;
    grid-row: 2;
    grid-column: span 6;
    justify-content: space-between;
    align-items: flex-start;
    width: 100%;
    .socials {
      display: flex;
      gap: 0.5rem;
    }
  }
  @media screen and (max-width: 1024px) {
    grid-column: 2/ 10;
    padding-bottom: 8rem;
    .buttons {
      grid-column: 1/ 12;
    }
  }
  @media screen and (max-width: 720px) {
    grid-template-columns: repeat(6, 1fr);
    grid-column: 1/7;
    padding-inline: 1rem;
    padding-bottom: 12rem; /* Extra space for mobile buttons stacking */
    .buttons {
      grid-column: span 6;
    }
    .socials {
      flex-wrap: wrap;
    }
  }
`;

export const ContactForm = styled.form`
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  align-self: center;
  grid-column: 1/ 7;
  grid-gap: 1rem;
  grid-template-rows: min-content auto;
  height: min-content;
  
  input {
    grid-column: span 1;
  }
  textarea {
    grid-column: span 2;
  }
  
  @media screen and (max-width: 1024px) {
    grid-column: 1/ 12;
  }
  @media screen and (max-width: 720px) {
    grid-template-columns: 1fr 1fr;
    grid-column: 1/ 7;
    input {
      grid-column: span 2;
    }
    textarea {
      grid-column: span 2;
    }
  }
`;

export const IconButton = styled(Button)`
  padding: 0;
  width: 60px;
  height: 60px;

  @media screen and (max-width: 720px) {
    width: 45px;
    height: 45px;
  }
`;

export const DownloadButton = styled(Button)`
  padding-block: 0;
  display: flex;
  gap: 0.5rem;
  height: 60px;

  @media screen and (max-width: 720px) {
    height: 45px;
  }
`;

export const SubmitButton = styled(Button)`
    grid-column: 3;
    grid-row: 1/3;
    height: 100%;
    width: 60px; /* Match width of DownloadButton/IconButton usually ~60px */
    writing-mode: vertical-rl;
    text-orientation: mixed;
    transform: rotate(180deg); /* Flip it so text reads bottom-to-top or check preference. vertical-rl usually reads top-to-bottom. standard vertical is fine. rotate(180) makes it bottom-to-top. Let's try standard first? No, vertical-rl flows right to left. text-orientation mixed rotates characters. */
    /* Actually simple rotation might be better if we want 'Submit' reading up */
    
    /* Let's stick to standard vertical-rl which is standard for side text. */
    writing-mode: vertical-rl;
    text-orientation: sideways;
    transform: rotate(180deg); /* To read from Bottom to Top which is common for side buttons, OR Top to Bottom. Let's do standard 'Read from Right' which usually means Top to Bottom? */
    /* Correction: text-orientation: sideways with vertical-rl makes it sit on side. */
    
    font-size: 1.5rem; /* Increase size */
    padding: 0;
    
    @media screen and (max-width: 720px) {
        /* Mobile Reset */
        grid-column: span 2;
        grid-row: auto;
        height: auto;
        width: auto;
        writing-mode: horizontal-tb;
        text-orientation: initial;
        transform: none;
        padding: 0.5rem 2rem;
        margin-top: 1rem;
    }
`;
