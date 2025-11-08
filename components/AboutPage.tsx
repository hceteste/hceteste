import React from 'react';
import { useScrollReveal, KineticText } from './ui/Animations';

const AboutPage: React.FC = () => {
    const addToRefs = useScrollReveal();

    return (
        <div className="bg-soft-gray pt-24">
            <div 
                className="relative h-[70vh] flex items-center justify-center overflow-hidden"
            >
                <div 
                    className="absolute inset-0 w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: 'url(https://picsum.photos/seed/about/1280/600?format=webp&quality=70)' }}
                ></div>
                <div className="absolute inset-0 bg-primary opacity-70"></div>
                <div className="relative z-10 text-white text-center px-4 pt-16">
                     <h1 ref={addToRefs} className="font-armstrong text-5xl md:text-8xl uppercase tracking-wider scroll-reveal">
                        <KineticText text="A Arte da Precisão" />
                    </h1>
                    <p ref={addToRefs} className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-white/80 scroll-reveal" style={{transitionDelay: '300ms'}}>
                        Desde 2005, unimos engenharia e design para criar esquadrias de alumínio que definem padrões de qualidade e inovação.
                    </p>
                </div>
            </div>

            <div className="bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-28">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div ref={addToRefs} className="scroll-reveal">
                            <h2 className="font-armstrong text-4xl md:text-5xl uppercase text-heading tracking-wider mb-8"><KineticText text="Nossa História" /></h2>
                            <div className="space-y-6 text-body/90 text-lg leading-relaxed">
                                <p>
                                    Fundada em 2005, a HCE Esquadrias nasceu da paixão pela engenharia de precisão e pelo design arquitetônico. Desde o início, nosso foco foi singular: dominar a arte de trabalhar com o alumínio. Não somos generalistas; somos artesãos técnicos, dedicados a transformar projetos em realidade com a máxima qualidade e durabilidade.
                                </p>
                                <p>
                                    Ao longo de quase duas décadas, construímos uma reputação de confiança junto a arquitetos, engenheiros e clientes finais que não abrem mão da excelência. Cada projeto é um compromisso com a perfeição, desde a escolha do perfil de alumínio até a instalação final.
                                </p>
                            </div>
                        </div>
                        <div ref={addToRefs} className="relative h-[400px] lg:h-[500px] scroll-reveal" style={{transitionDelay: '200ms'}}>
                            <img loading="lazy" decoding="async" src="https://picsum.photos/seed/factory/600/450?format=webp&quality=70" alt="Fábrica da HCE Esquadrias" width="600" height="450" className="absolute w-full h-full object-cover rounded-4xl shadow-2xl"/>
                            <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-soft-gray rounded-3xl hidden lg:block"></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-32">
                <div ref={addToRefs} className="text-center mb-20 scroll-reveal">
                    <h2 className="font-armstrong text-5xl md:text-6xl uppercase text-heading tracking-wider"><KineticText text="Nossos Pilares" /></h2>
                </div>
                <div ref={addToRefs} className="grid grid-cols-1 md:grid-cols-3 gap-12 scroll-reveal" style={{transitionDelay: '200ms'}}>
                    {/* Missão */}
                    <div className="bg-transparent p-8 rounded-3xl text-center">
                        <h3 className="font-armstrong text-4xl uppercase text-heading tracking-wider mb-4">Missão</h3>
                        <p className="text-body/80 text-lg">
                            Entregar soluções em esquadrias de alumínio que superem as expectativas em design, performance e durabilidade.
                        </p>
                    </div>
                    {/* Visão */}
                    <div className="bg-transparent p-8 rounded-3xl text-center border-l border-r border-slate-300">
                        <h3 className="font-armstrong text-4xl uppercase text-heading tracking-wider mb-4">Visão</h3>
                        <p className="text-body/80 text-lg">
                            Ser a referência em esquadrias de alto padrão, reconhecida pela precisão técnica, inovação e excelência no atendimento.
                        </p>
                    </div>
                    {/* Valores */}
                    <div className="bg-transparent p-8 rounded-3xl text-center">
                        <h3 className="font-armstrong text-4xl uppercase text-heading tracking-wider mb-4">Valores</h3>
                        <p className="text-body/80 text-lg">
                           Qualidade, Precisão, Confiança, Inovação e Parceria.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;