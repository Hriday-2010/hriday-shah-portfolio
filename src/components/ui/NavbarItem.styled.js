import styled from "styled-components";
import { blue, typeScale } from "../../utils";

export const NavbarItem = styled.a`
  font-size: ${typeScale.text};
  font-weight: semibold;
  color: rgba(255, 255, 255, 0.7);
  transition: all 0.3s ease-out;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  user-select: none;
  
  .dot {
    width: 6px;
    height: 6px;
    background-color: ${blue["60"]};
    box-shadow: 0 0 10px ${blue["60"]};
    border-radius: 50%;
    position: absolute;
    bottom: -12px;
    left: 50%;
    transform: translateX(-50%);
  }
  &:hover,
  &:focus {
    color: #fffa;
  }

  &:active,
  &.active {
    color: #fff;
  }

  @media screen and (max-width: 720px) {
    margin-left: 0.5rem;
    color: #fff7;
    .dot {
      left: -15px;
      bottom: 50%;
      transform: translateY(50%);
    }
  }
`;
