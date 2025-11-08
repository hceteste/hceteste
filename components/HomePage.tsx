import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from './icons';
import { useScrollReveal, KineticText } from './ui/Animations';


const useParallax = (speed: number, enabled: boolean) => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!enabled) {
            return;
        }

        let ticking = false;
        let lastScrollY = window.pageYOffset;

        const update = () => {
            if (ref.current && ref.current.parentElement) {
                const parentElement = ref.current.parentElement;
                const elementTop = parentElement.offsetTop;
                const elementHeight = parentElement.offsetHeight;
                const viewportHeight = window.innerHeight;

                // Only perform calculations if the element is roughly in view
                if (lastScrollY + viewportHeight > elementTop && lastScrollY < elementTop + elementHeight) {
                    const relativeScroll = lastScrollY - elementTop;
                    ref.current.style.transform = `translateY(${relativeScroll * speed}px)`;
                }
            }
            ticking = false;
        };

        const onScroll = () => {
            lastScrollY = window.pageYOffset;
            if (!ticking) {
                window.requestAnimationFrame(update);
                ticking = true;
            }
        };
        
        // Use passive listener for better scroll performance
        window.addEventListener('scroll', onScroll, { passive: true });
        
        // Initial update
        onScroll();

        return () => window.removeEventListener('scroll', onScroll);
    }, [speed, enabled]);
    
    return ref;
}

const HomePage: React.FC = () => {
    const addToRefs = useScrollReveal();
    
    // Lazy loading for the final CTA section to improve initial scroll performance
    const [isCtaVisible, setIsCtaVisible] = useState(false);
    const ctaSectionRef = useRef<HTMLElement>(null);
    const parallaxBgRef = useParallax(0.2, isCtaVisible);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                // If the element is intersecting, update the state
                if (entry.isIntersecting) {
                    setIsCtaVisible(true);
                    // We only need to do this once, so we can unobserve
                    if (ctaSectionRef.current) {
                        observer.unobserve(ctaSectionRef.current);
                    }
                }
            },
            {
                // Start loading the image 200px before it enters the viewport
                rootMargin: '200px',
            }
        );

        if (ctaSectionRef.current) {
            observer.observe(ctaSectionRef.current);
        }

        return () => {
            if (ctaSectionRef.current) {
                observer.unobserve(ctaSectionRef.current);
            }
        };
    }, []);


    return (
        <div className="bg-soft-gray overflow-x-hidden">
            {/* Hero Section */}
            <section className="min-h-screen container mx-auto px-4 sm:px-6 lg:px-8 flex items-center pt-28 pb-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="text-left">
                        <h1 ref={addToRefs} className="font-armstrong text-6xl md:text-8xl lg:text-9xl uppercase text-heading tracking-tighter leading-normal scroll-reveal">
                           <KineticText text="Precisão que Transforma Ambientes" />
                        </h1>
                        <p ref={addToRefs} className="mt-8 text-lg md:text-xl max-w-lg text-body scroll-reveal" style={{ transitionDelay: '500ms' }}>
                            Desenvolvemos esquadrias de alumínio de alto padrão que unem design arrojado, performance técnica e durabilidade para projetos residenciais e comerciais.
                        </p>
                        <div ref={addToRefs} className="mt-12 scroll-reveal" style={{ transitionDelay: '700ms' }}>
                            <Link to="/contato" className="inline-block bg-primary text-white font-bold text-lg uppercase px-12 py-5 rounded-full transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl shimmer-effect">
                                Solicite um Orçamento
                            </Link>
                        </div>
                    </div>
                    <div ref={addToRefs} className="relative w-full h-auto aspect-[2/3] scroll-reveal" style={{ transitionDelay: '300ms' }}>
                       <div className="absolute inset-0 bg-white rounded-5xl transform -rotate-3 shadow-2xl transition-transform duration-500 hover:rotate-0"></div>
                       <img loading="eager" decoding="async" src="https://picsum.photos/seed/hero-new/600/900?format=webp&quality=70" alt="Projeto com esquadrias de alumínio modernas" width="600" height="900" className="absolute inset-0 w-full h-full object-cover rounded-5xl shadow-2xl artistic-hover"/>
                    </div>
                </div>
            </section>
            
            {/* Services Overview Section */}
            <section className="py-28 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div ref={addToRefs} className="max-w-4xl mb-20 scroll-reveal">
                         <h2 className="font-armstrong text-5xl md:text-7xl uppercase text-heading tracking-tight"><KineticText text="Nossas Soluções em Alumínio" /></h2>
                         <p className="mt-4 text-lg text-body max-w-2xl">Do conceito à instalação, nossa especialidade é o alumínio. Criamos peças sob medida que se integram perfeitamente à sua arquitetura.</p>
                    </div>
                    <div className="space-y-20">
                        {['Janelas e Portas', 'Fachadas e Estruturas', 'Manutenção Especializada'].map((service, index) => (
                             <div key={index} ref={addToRefs} className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center scroll-reveal" style={{transitionDelay: `${index * 150}ms`}}>
                                <div className="md:col-span-1">
                                    <span className="font-armstrong text-3xl text-primary/30 hidden md:block">0{index + 1}</span>
                                </div>
                                <div className="md:col-span-5">
                                    <h3 className="font-armstrong text-4xl md:text-5xl uppercase text-heading">{service}</h3>
                                </div>
                                <div className="md:col-span-6">
                                    <p className="text-body text-lg max-w-md">Soluções que garantem isolamento termoacústico, segurança e um design impecável para o seu projeto.</p>
                                </div>
                             </div>
                        ))}
                    </div>
                     <div ref={addToRefs} className="mt-20 scroll-reveal">
                        <Link to="/servicos" className="inline-flex items-center text-primary font-bold group text-xl transition-colors duration-300 hover:text-body">
                            Conheça todos os detalhes
                            <ArrowRightIcon className="w-6 h-6 ml-3 transition-transform duration-300 group-hover:translate-x-2 text-primary/80" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Portfolio Showcase */}
            <section className="py-32 bg-soft-gray overflow-hidden">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div ref={addToRefs} className="scroll-reveal z-10">
                             <h2 className="font-armstrong text-5xl md:text-7xl uppercase text-heading tracking-tight"><KineticText text="Projetos que Inspiram" /></h2>
                             <p className="mt-6 text-lg text-body max-w-md">Cada projeto é uma prova do nosso compromisso com a excelência. Veja como a HCE transforma espaços.</p>
                             <Link to="/portfolio" className="mt-10 inline-block bg-primary text-white font-bold text-md uppercase px-10 py-4 rounded-full transition-all duration-300 ease-in-out hover:scale-105 hover:bg-heading shadow-xl shimmer-effect">
                                 Ver Portfólio Completo
                             </Link>
                        </div>
                         <div ref={addToRefs} className="relative h-[500px] lg:h-[600px] scroll-reveal" style={{ transitionDelay: '200ms' }}>
                            <img loading="lazy" decoding="async" src="https://picsum.photos/seed/show1/400/500?format=webp&quality=70" alt="Projeto 1" width="400" height="500" className="absolute top-0 left-0 w-3/5 rounded-4xl shadow-2xl artistic-hover transform hover:scale-105 transition-transform duration-500 z-10" />
                            <img loading="lazy" decoding="async" src="https://picsum.photos/seed/show2/400/500?format=webp&quality=70" alt="Projeto 2" width="400" height="500" className="absolute bottom-0 right-0 w-3/5 rounded-4xl shadow-2xl artistic-hover transform hover:scale-105 transition-transform duration-500" />
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Final CTA Section with Performant Parallax */}
            <section ref={ctaSectionRef} className={`relative bg-primary py-32 text-white overflow-hidden scroll-reveal ${isCtaVisible ? 'is-revealed' : ''}`}>
                <div 
                    ref={parallaxBgRef} 
                    className="absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000" 
                    style={{ 
                        backgroundImage: isCtaVisible ? `url(https://picsum.photos/seed/cta-bg/1280/720?format=webp&quality=70)` : 'none',
                        opacity: isCtaVisible ? 1 : 0,
                        willChange: 'transform, opacity' 
                    }}
                ></div>
                <div className="absolute inset-0 bg-primary/80"></div>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <h2 className="font-armstrong text-5xl md:text-7xl uppercase tracking-wider mb-6"><KineticText text="Vamos construir algo incrível juntos?"/></h2>
                    <p className="text-white/80 text-xl max-w-3xl mx-auto mb-10">Sua visão, nossa precisão. Entre em contato e descubra o potencial do alumínio para o seu projeto.</p>
                    <Link to="/contato" className="inline-block bg-white text-primary font-bold font-poppins text-lg uppercase px-12 py-5 rounded-full transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl shimmer-effect">
                        Fale com um Especialista
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default HomePage;