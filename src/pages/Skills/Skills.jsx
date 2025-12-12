import React from "react";
import { Page } from "../../components/Page";
import { codingLanguages, certifications } from "../../data";
import {
    SkillsPageWrapper,
    MarqueeContainer,
    SkillItem,
    CertCard,
    SectionTitle
} from "./Skills.styled";
import { InteractiveMarquee } from "../../components/ui/InteractiveMarquee";

export const Skills = () => {
    return (
        <Page header="Skills">
            <SkillsPageWrapper id="skills-page">

                {/* Languages Marquee */}
                <div>
                    <SectionTitle>Technologies I use</SectionTitle>
                    <MarqueeContainer>
                        <div className="track">
                            {/* Duplicate for infinite loop */}
                            {[...codingLanguages, ...codingLanguages].map((skill, index) => {
                                const Icon = skill.icon;
                                return (
                                    <SkillItem key={index} color={skill.color}>
                                        <Icon />
                                        <span>{skill.name}</span>
                                    </SkillItem>
                                );
                            })}
                        </div>
                    </MarqueeContainer>
                </div>

                {/* Certifications Marquee */}
                <div>
                    <SectionTitle>Certifications</SectionTitle>
                    <InteractiveMarquee speed={1.5}>
                        {[...certifications, ...certifications].map((cert, index) => (
                            <CertCard key={index}>
                                <h4>{cert.title}</h4>
                                <span className="issuer">{cert.issuer} • {cert.date}</span>
                                <p>{cert.description}</p>
                            </CertCard>
                        ))}
                    </InteractiveMarquee>
                </div>

            </SkillsPageWrapper>
        </Page>
    );
};
