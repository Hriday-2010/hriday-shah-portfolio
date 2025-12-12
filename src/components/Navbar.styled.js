import styled from "styled-components";

export const StyledNavbar = styled.nav`
  position: fixed;
  bottom: 2rem;
  top: auto;
  left: 50%;
  transform: translateX(-50%);
  padding: 0.5rem 2rem;
  z-index: 100;
  border-radius: 50px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
  width: fit-content;

  ul {
    display: flex;
    list-style: none;
    gap: 2.5rem;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding: 0;

    /* Styling for the Cat item to make it pop out */
    .home_navbar-item {
      position: relative;
      margin-top: -65px; 
      transform: scale(1.1);
      transition: transform 0.3s ease;
      
      &:hover {
        transform: scale(1.15) translateY(-5px);
      }
    }
  }

  @media screen and (max-width: 720px) {
    bottom: 1rem;
    padding: 0.6rem 1.5rem;
    width: 90vw;
    gap: 0;
    justify-content: space-between;
    
    ul {
        width: 100%;
        justify-content: space-between;
        gap: 0;

        .home_navbar-item {
            margin-top: -55px;
            transform: scale(0.9);
        }
    }
    /* We are not sidebar anymore, keep it bottom bar */
    left: 50%;
    transform: translateX(-50%);
    height: auto;
    background: rgba(255, 255, 255, 0.1);
  }
`;
