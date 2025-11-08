import React, { useState } from 'react';

type ServiceTab = 'windows' | 'doors' | 'structures' | 'maintenance';

const servicesData = {
    windows: {
        title: 'Janelas de Alumínio',
        description: 'Projetamos e instalamos janelas de alumínio que combinam estética, funcionalidade e performance. Trabalhamos com as melhores linhas do mercado, como Gold e Suprema, para garantir o máximo de qualidade.',
        details: [
            { title: 'Janelas de Correr', content: 'Ideal para vãos amplos, otimizam o espaço e proporcionam excelente ventilação e luminosidade.', image: 'https://picsum.photos/seed/slidingwindow/600/450?format=webp&quality=70' },
            { title: 'Janelas Maxim-ar', content: 'Perfeitas para banheiros e cozinhas, permitem ventilação permanente com segurança e privacidade.', image: 'https://picsum.photos/seed/maximar/600/450?format=webp&quality=70' },
            { title: 'Janelas Acústicas', content: 'Com vidros duplos ou laminados, oferecem isolamento sonoro superior, ideal para centros urbanos.', image: 'https://picsum.photos/seed/acousticwindow/600/450?format=webp&quality=70' }
        ]
    },
    doors: {
        title: 'Portas de Alumínio',
        description: 'Nossas portas de alumínio são sinônimo de segurança, durabilidade e design imponente. Cada peça é fabricada sob medida para o seu projeto.',
        details: [
            { title: 'Portas Pivotantes', content: 'Uma solução moderna e sofisticada para entradas principais, com design clean e funcionamento suave.', image: 'https://picsum.photos/seed/pivotdoor/600/450?format=webp&quality=70' },
            { title: 'Portas de Correr', content: 'Integram ambientes com elegância, perfeitas para varandas, sacadas e salas de estar.', image: 'https://picsum.photos/seed/slidingdoor/600/450?format=webp&quality=70' },
            { title: 'Portas de Entrada', content: 'Robustez e design personalizado para causar a melhor primeira impressão com total segurança.', image: 'https://picsum.photos/seed/entrydoor/600/450?format=webp&quality=70' }
        ]
    },
    structures: {
        title: 'Estruturas Especiais',
        description: 'Executamos projetos especiais que exigem alta capacidade técnica e precisão, transformando a arquitetura do seu imóvel.',
        details: [
            { title: 'Fachadas de Vidro (Pele de Vidro)', content: 'Solução que valoriza o imóvel com um visual moderno, limpo e sofisticado, otimizando a iluminação natural.', image: 'https://picsum.photos/seed/glassfacade/600/450?format=webp&quality=70' },
            { title: 'Guarda-corpos de Alumínio', content: 'Segurança e design minimalista para sacadas, escadas e mezaninos, com vidro ou apenas alumínio.', image: 'https://picsum.photos/seed/railing/600/450?format=webp&quality=70' },
            { title: 'Coberturas de Alumínio e Vidro', content: 'Para áreas externas, garagens e jardins de inverno, protegendo com estilo e durabilidade.', image: 'https://picsum.photos/seed/roof/600/450?format=webp&quality=70' }
        ]
    },
    maintenance: {
        title: 'Manutenção de Alumínio',
        description: 'Oferecemos serviços especializados de manutenção para garantir a longevidade e o perfeito funcionamento de suas esquadrias de alumínio.',
        details: [
            { title: 'Manutenção Preventiva', content: 'Revisão periódica de roldanas, fechos, vedações e regulagens para evitar problemas futuros.', image: 'https://picsum.photos/seed/preventive/600/450?format=webp&quality=70' },
            { title: 'Reparos e Troca de Componentes', content: 'Substituição de peças danificadas, troca de vidros e reparos em geral com componentes originais.', image: 'https://picsum.photos/seed/repair/600/450?format=webp&quality=70' },
        ]
    }
};


const ServicesPage: React.FC = () => {
    const [activeTab, setActiveTab] = useState<ServiceTab>('windows');
    const activeService = servicesData[activeTab];

    const TabButton: React.FC<{ tabId: ServiceTab; children: React.ReactNode }> = ({ tabId, children }) => (
        <button
            onClick={() => setActiveTab(tabId)}
            className={`px-6 py-3 rounded-full font-poppins font-semibold text-lg transition-all duration-300 ease-in-out transform hover:scale-105 ${activeTab === tabId ? 'bg-primary text-white shadow-lg' : 'text-body hover:bg-white hover:shadow-md'}`}
        >
            {children}
        </button>
    );

    return (
        <div className="bg-soft-gray min-h-screen pt-40">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="text-center max-w-4xl mx-auto">
                     <h1 className="font-armstrong text-5xl md:text-7xl uppercase text-heading tracking-wider">
                        Soluções Completas
                    </h1>
                    <p className="mt-4 text-lg text-body/80">
                        Explore nossa gama de serviços em alumínio. Cada solução é projetada com precisão para atender às necessidades específicas do seu projeto, unindo performance e estética.
                    </p>
                </div>

                <div className="my-20 flex justify-center flex-wrap gap-4 bg-slate-200/50 p-3 rounded-full">
                    <TabButton tabId="windows">Janelas</TabButton>
                    <TabButton tabId="doors">Portas</TabButton>
                    <TabButton tabId="structures">Estruturas</TabButton>
                    <TabButton tabId="maintenance">Manutenção</TabButton>
                </div>

                <div className="bg-white p-8 md:p-12 rounded-5xl shadow-2xl">
                    <h2 className="font-armstrong text-4xl md:text-5xl uppercase text-heading tracking-wider mb-4">{activeService.title}</h2>
                    <p className="text-body/80 text-lg mb-12 max-w-3xl">{activeService.description}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {activeService.details.map((item, index) => (
                            <div key={index} className="bg-soft-gray/60 rounded-4xl overflow-hidden group transition-all duration-500 ease-in-out hover:shadow-xl hover:-translate-y-2 relative">
                                <div className="overflow-hidden h-60">
                                    <img loading="lazy" decoding="async" src={item.image} alt={item.title} width="600" height="450" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                </div>
                                <div className="p-8">
                                    <h3 className="font-armstrong text-2xl uppercase text-heading mb-2">{item.title}</h3>
                                    <p className="text-body/80">{item.content}</p>
                                </div>
                                <div className="absolute inset-0 border-2 border-transparent rounded-4xl group-hover:border-primary/20 transition-all duration-300 pointer-events-none"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServicesPage;