"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type Language = "pt" | "en";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations = {
  pt: {
    // Cover Slide
    "cover.title": "Day Zero - Templo dos milagres",
    "cover.subtitle": "trabalho em progresso primeiros estudos by the force",

    // Corner Text
    "corner.text": "THE FORCE",

    // Text Slide
    "text.title1": "TEMPLO DOS",
    "text.title2": "MILAGRES",
    "text.subtitle": "DAY ZERO",
    "text.mainDesc":
      "O Templo dos Milagres é um espaço imersivo circular, construído em madeira, que une estética ritualística e tecnologia interativa.",
    "text.studyNote":
      "Este é um estudo inicial de forma e configuração, que servirá de base para as próximas fases. A instalação de luz interativa será inserida após a definição do shape da instalação, junto com elementos e símbolos de Milagres e Alagoas:",

    // Alagoas Elements
    "text.element1": "RENDA DE BILRO",
    "text.element1Desc":
      "Patrimônio imaterial alagoano, arte secular de tecer fios em padrões intrincados, transmitida através de gerações de rendeiras.",
    "text.element2": "MÁSCARAS DO BOBO GAIATO",
    "text.element2Desc":
      "Elementos característicos do folguedo tradicional alagoano, com suas expressões exageradas e cores vibrantes.",
    "text.element3": "GUERREIRO ALAGOANO",
    "text.element3Desc":
      "Manifestação cultural com suas cores vibrantes, chapéus ornamentados e geometrias complexas que narram histórias épicas.",
    "text.element4": "FAUNA MARINHA",
    "text.element4Desc":
      "Rica biodiversidade costeira incluindo peixe-boi, tartarugas marinhas e formações de corais únicos do litoral alagoano.",
    "text.element5": "BUMBA MEU BOI",
    "text.element5Desc":
      "Narrativa mítica tradicional que celebra a morte e ressurreição do boi, símbolo de renovação e abundância.",
    "text.element6": "COSTA DOS CORAIS",
    "text.element6Desc":
      "Segunda maior barreira de corais do mundo, com suas texturas e padrões orgânicos característicos dos recifes alagoanos.",

    // Journey Section
    "text.journeyTitle1": "JORNADA DO",
    "text.journeyTitle2": "VISITANTE",
    "text.step1": "ENTRADA",
    "text.step1Desc":
      "O visitante é recebido por uma voz meditativa que o guia, instruindo-o a mentalizar uma intenção ou desejo enquanto segura uma semente.",
    "text.step2": "PERCURSO CIRCULAR",
    "text.step2Desc":
      "Um caminho marcado no chão leva o visitante até o centro da instalação.",
    "text.step3": "ATO CENTRAL",
    "text.step3Desc":
      "No centro, um bowl de cristal sobre um pedestal abriga um sensor de ativação. Quando o visitante solta a semente no bowl, o sensor detecta o movimento e aciona:",
    "text.step3Detail1":
      "Um feixe de laser branco-azulado dispara verticalmente pelo óculo do teto.",
    "text.step3Detail2":
      "Ondas de luz percorrem a estrutura seguindo seu desenho arquitetônico.",
    "text.step3Detail3": "Um impacto sonoro reverbera pela instalação.",
    "text.step4": "ENCERRAMENTO",
    "text.step4Desc":
      "As sementes recolhidas serão posteriormente plantadas, transformando o gesto em um ato real de regeneração e continuidade.",

    // Video Slides
    option: "OPÇÃO",
    installation: "Instalação",

    // Slide Options (without the word "slide")
    "slide.option1": "OPÇÃO 1",
    "slide.option2": "OPÇÃO 2",
    "slide.option3": "OPÇÃO 3",
    "slide.option4": "OPÇÃO 4",
    "slide.option5": "OPÇÃO 5",
    "slide.option6": "OPÇÃO 6",
    "slide.option7": "OPÇÃO 7",
    "slide.option8": "OPÇÃO 8",

    // Installation Names (mapped to slide.installation keys)
    "slide.installation1": "Instalação Nexus Temporal",
    "slide.installation2": "Instalação Prisma Infinito",
    "slide.installation3": "Instalação Vórtice Quântico",
    "slide.installation4": "Instalação Eco Dimensional",
    "slide.installation5": "Instalação Espelho Fractal",
    "slide.installation6": "Instalação Portal Etéreo",
    "slide.installation7": "Instalação Cosmos Vibrante",
    "slide.installation8": "Instalação Horizonte Onírico",

    // Installation Names (original keys for other uses)
    "installation.corais": "Corais Fractais",
    "installation.rendas": "Rendas Digitais",
    "installation.mariscos": "Mariscos Luminosos",
    "installation.coqueirais": "Coqueirais Cinéticos",
    "installation.lagoas": "Lagoas Suspensas",
    "installation.barroco": "Barroco Fluido",
    "installation.pescadores": "Pescadores Holográficos",
    "installation.folguedos": "Folguedos Espectrais",

    // Software Slide
    "software.title": "SOFTWARE",
    "software.subtitle": "Controle de Iluminação",
    "software.text1":
      "Sistema de controle desenvolvido para o Templo dos Milagres",
    "software.text2": "Integração em tempo real com equipamentos de luz e som",
    "software.text3": "Padrões generativos de luz",
    "software.text4": "Sincronização de som",
    "software.text5": "Interface de controle de equipamentos",
    "software.text6": "Sistema em desenvolvimento",
    "software.creator": "criado por the force",
  },
  en: {
    // Cover Slide
    "cover.title": "Day Zero - Temple of miracles",
    "cover.subtitle": "work in progress first studies by the force",

    // Corner Text
    "corner.text": "THE FORCE",

    // Text Slide
    "text.title1": "TEMPLE OF",
    "text.title2": "MIRACLES",
    "text.subtitle": "DAY ZERO",
    "text.mainDesc":
      "The Temple of Miracles is a circular immersive space, built in wood, that unites ritualistic aesthetics and interactive technology.",
    "text.studyNote":
      "This is an initial study of form and configuration, which will serve as a basis for the next phases. The interactive light installation will be added after the installation shape is defined, along with elements and symbols from Miracles and Alagoas:",

    // Alagoas Elements
    "text.element1": "BILRO LACE",
    "text.element1Desc":
      "Alagoan intangible heritage, secular art of weaving threads in intricate patterns, transmitted through generations of lacemakers.",
    "text.element2": "BOBO GAIATO MASKS",
    "text.element2Desc":
      "Characteristic elements of traditional Alagoan folk dance, with their exaggerated expressions and vibrant colors.",
    "text.element3": "ALAGOAN WARRIOR",
    "text.element3Desc":
      "Cultural manifestation with its vibrant colors, ornate hats and complex geometries that narrate epic stories.",
    "text.element4": "MARINE FAUNA",
    "text.element4Desc":
      "Rich coastal biodiversity including manatees, sea turtles and unique coral formations of the Alagoan coast.",
    "text.element5": "BUMBA MEU BOI",
    "text.element5Desc":
      "Traditional mythical narrative that celebrates the death and resurrection of the ox, symbol of renewal and abundance.",
    "text.element6": "CORAL COAST",
    "text.element6Desc":
      "Second largest coral barrier in the world, with its textures and organic patterns characteristic of Alagoan reefs.",

    // Journey Section
    "text.journeyTitle1": "VISITOR",
    "text.journeyTitle2": "JOURNEY",
    "text.step1": "ENTRANCE",
    "text.step1Desc":
      "The visitor is received by a meditative voice that guides them, instructing them to mentalize an intention or desire while holding a seed.",
    "text.step2": "CIRCULAR PATH",
    "text.step2Desc":
      "A marked path on the floor leads the visitor to the center of the installation.",
    "text.step3": "CENTRAL ACT",
    "text.step3Desc":
      "In the center, a crystal bowl on a pedestal houses an activation sensor. When the visitor drops the seed in the bowl, the sensor detects the movement and triggers:",
    "text.step3Detail1":
      "A blue-white laser beam shoots vertically through the ceiling oculus.",
    "text.step3Detail2":
      "Waves of light travel through the structure following its architectural design.",
    "text.step3Detail3":
      "A sound impact reverberates through the installation.",
    "text.step4": "CLOSURE",
    "text.step4Desc":
      "The collected seeds will later be planted, transforming the gesture into a real act of regeneration and continuity.",

    // Video Slides
    option: "OPTION",
    installation: "Installation",

    // Slide Options (without the word "slide")
    "slide.option1": "OPTION 1",
    "slide.option2": "OPTION 2",
    "slide.option3": "OPTION 3",
    "slide.option4": "OPTION 4",
    "slide.option5": "OPTION 5",
    "slide.option6": "OPTION 6",
    "slide.option7": "OPTION 7",
    "slide.option8": "OPTION 8",

    // Installation Names (mapped to slide.installation keys)
    "slide.installation1": "Temporal Nexus Installation",
    "slide.installation2": "Infinite Prism Installation",
    "slide.installation3": "Quantum Vortex Installation",
    "slide.installation4": "Dimensional Echo Installation",
    "slide.installation5": "Fractal Mirror Installation",
    "slide.installation6": "Ethereal Portal Installation",
    "slide.installation7": "Vibrant Cosmos Installation",
    "slide.installation8": "Oneiric Horizon Installation",

    // Installation Names (original keys for other uses)
    "installation.corais": "Fractal Corals",
    "installation.rendas": "Digital Laces",
    "installation.mariscos": "Luminous Shellfish",
    "installation.coqueirais": "Kinetic Coconut Groves",
    "installation.lagoas": "Suspended Lagoons",
    "installation.barroco": "Fluid Baroque",
    "installation.pescadores": "Holographic Fishermen",
    "installation.folguedos": "Spectral Folk Dances",

    // Software Slide
    "software.title": "SOFTWARE",
    "software.subtitle": "Lighting Control",
    "software.text1": "Control system developed for the Temple of Miracles",
    "software.text2": "Real-time integration with light and sound equipment",
    "software.text3": "Generative light patterns",
    "software.text4": "Sound synchronization",
    "software.text5": "Equipment control interface",
    "software.text6": "System in development",
    "software.creator": "created by the force",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("pt");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "pt" ? "en" : "pt"));
  };

  const t = (key: string): string => {
    return (
      translations[language][key as keyof (typeof translations)["pt"]] || key
    );
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
