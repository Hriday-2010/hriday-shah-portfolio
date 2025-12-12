import React from 'react';
import styled, { keyframes } from 'styled-components';
import { Button } from '../../components/form';
import { AiOutlineClose, AiFillGithub } from 'react-icons/ai';
import { blue, typeScale } from '../../utils';

const fadeIn = keyframes`
    from { opacity: 0; backdrop-filter: blur(0px); }
    to { opacity: 1; backdrop-filter: blur(5px); }
`;

const flipIn = keyframes`
    0% { transform: perspective(2000px) rotateY(-90deg); opacity: 0; }
    100% { transform: perspective(2000px) rotateY(0deg); opacity: 1; }
`;

const ModalOverlay = styled.div`
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0,0,0,0.85);
    backdrop-filter: blur(8px);
    z-index: 2000;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 1rem;
    animation: ${fadeIn} 0.3s ease forwards;
`;

const ModalContent = styled.div`
    width: 850px;
    max-width: 90vw;
    height: 500px;
    background: #1f1f1f;
    border: 1px solid ${props => props.brandColor ? props.brandColor["50"] : blue["50"]};
    border-radius: 1.5rem;
    box-shadow: 0 0 50px rgba(0,0,0,0.8);
    display: grid;
    grid-template-columns: 350px 1fr; /* Fixed width for image column */
    overflow: hidden;
    position: relative;
    transform-style: preserve-3d;
    animation: ${flipIn} 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
    
    @media screen and (max-width: 850px) {
        grid-template-columns: 1fr;
        grid-template-rows: 150px 1fr;
        height: 65vh;
        width: 85vw;
    }

    @media screen and (max-width: 480px) {
        grid-template-rows: 140px 1fr;
        height: 60vh;
        width: 90vw;
    }
`;

const ImageContainer = styled.div`
    background: rgba(0,0,0,0.2);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
    position: relative;
    border-right: 1px solid rgba(255,255,255,0.05);

    .logo-frame {
        width: 100%;
        max-width: 200px;
        aspect-ratio: 1;
        background-image: url(${props => props.image});
        background-size: cover;
        background-position: center;
        border-radius: 20px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.5);
        border: 2px solid rgba(255,255,255,0.1);
        transform: rotate(-3deg);
        transition: transform 0.3s ease;
        
        &:hover {
            transform: rotate(0deg) scale(1.05);
        }
    }
    
    @media screen and (max-width: 850px) {
        border-right: none;
        border-bottom: 1px solid rgba(255,255,255,0.05);
        padding: 1rem;
        .logo-frame {
            max-width: 120px;
        }
    }
`;

const DetailsSection = styled.div`
    padding: 2.5rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    color: white;
    overflow-y: auto;
    
    /* Scrollbar styling */
    &::-webkit-scrollbar { width: 6px; }
    &::-webkit-scrollbar-track { background: transparent; }
    &::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 3px; }
    &::-webkit-scrollbar-thumb:hover { background: rgba(255,255,255,0.2); }
    
    .header {
        border-bottom: 1px solid rgba(255,255,255,0.1);
        padding-bottom: 1rem;
        margin-bottom: 0.5rem;
    }

    h2 {
        font-size: ${typeScale.h2}; /* Smaller than display */
        margin: 0;
        color: ${props => props.brandColor ? props.brandColor["50"] : blue["50"]};
        line-height: 1.1;
        font-family: inherit;
    }
    
    .role {
        font-size: ${typeScale.helperText};
        color: #888;
        margin-top: 0.5rem;
        text-transform: uppercase;
        letter-spacing: 1px;
    }
    
    p {
        font-size: 1rem; /* readable regular size */
        line-height: 1.6;
        color: #ccc;
        white-space: pre-line;
        margin: 0;
        flex-grow: 1; /* Pushes buttons down */
    }
    
    .actions {
        margin-top: 1rem;
        padding-top: 1rem;
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
        border-top: 1px solid rgba(255,255,255,0.05);
    }
    
    @media screen and (max-width: 600px) {
        padding: 1.5rem;
    }
`;

const CloseBtn = styled.button`
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: transparent;
    border: none;
    color: rgba(255,255,255,0.5);
    cursor: pointer;
    width: 32px; height: 32px;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.2s;
    z-index: 10;
    
    &:hover {
        color: white;
        background: rgba(255,255,255,0.1);
        border-radius: 50%;
    }
`;

export const ProjectDetailModal = ({ project, onClose, brandColor }) => {
    if (!project) return null;

    // Stop propagation on overlay click to close?
    return (
        <ModalOverlay onClick={onClose}>
            <ModalContent onClick={e => e.stopPropagation()} brandColor={brandColor}>
                <CloseBtn onClick={onClose}>
                    <AiOutlineClose size={20} />
                </CloseBtn>

                <ImageContainer image={project.image}>
                    <div className="logo-frame" />
                </ImageContainer>

                <DetailsSection brandColor={brandColor}>
                    <div className="header">
                        <h2>{project.title}</h2>
                    </div>

                    <p>{project.description}</p>

                    <div className="actions">
                        {project.link && (
                            <a href={project.link} target="_blank" rel="noopener noreferrer">
                                <Button sm>Visit Project</Button>
                            </a>
                        )}
                        {project.github && (
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                                <Button sm>View Code <AiFillGithub style={{ marginLeft: 5 }} /></Button>
                            </a>
                        )}
                    </div>
                </DetailsSection>
            </ModalContent>
        </ModalOverlay>
    );
};
