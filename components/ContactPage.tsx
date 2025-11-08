import React, { useState } from 'react';
import { PhoneIcon, MailIcon, LocationIcon, PaperClipIcon, ArrowRightIcon, CheckCircleIcon } from './icons';

const ProgressBar: React.FC<{ currentStep: number; totalSteps: number }> = ({ currentStep, totalSteps }) => {
    return (
        <div className="w-full bg-slate-200 rounded-full h-2.5 mb-12">
            <div
                className="bg-primary h-2.5 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            ></div>
        </div>
    );
};


const ContactPage: React.FC = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        whatsapp: '',
        projectType: '',
        service: '',
        message: '',
    });
    const [fileName, setFileName] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prevState => ({ ...prevState, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setFileName(e.target.files[0].name);
        } else {
            setFileName('');
        }
    };

    const nextStep = () => setStep(prev => prev < 4 ? prev + 1 : prev);
    const prevStep = () => setStep(prev => prev > 1 ? prev - 1 : prev);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form data submitted:', formData);
        nextStep(); // Go to success step
    };
    
    const formElementClasses = "minimal-input w-full px-0 py-2 bg-transparent border-0 border-b-2 border-slate-300 focus:ring-0 focus:border-primary transition-colors text-lg text-primary placeholder-transparent";

    return (
        <div className="bg-white pt-40 pb-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 max-w-4xl mx-auto">
                     <h1 className="font-armstrong text-5xl md:text-7xl uppercase text-heading tracking-wider">
                        Solicite um Orçamento
                    </h1>
                    <p className="mt-4 text-lg text-body/70">Siga os 3 passos para nos enviar os detalhes do seu projeto. Nossa equipe técnica retornará o mais breve possível.</p>
                </div>

                 <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
                    {/* Form Column */}
                    <div className="lg:col-span-2 bg-soft-gray/50 p-8 sm:p-12 rounded-4xl shadow-lg">
                       {step < 4 ? <ProgressBar currentStep={step} totalSteps={3} /> : <div className="mb-12"></div>}
                        <form onSubmit={handleSubmit}>
                            {step === 1 && (
                                <div className="space-y-10 animate-fade-in-up">
                                    <h2 className="font-armstrong text-3xl uppercase text-heading">Passo 1: Suas Informações de Contato</h2>
                                    <div className="input-group">
                                        <input type="text" name="name" id="name" required className={formElementClasses} value={formData.name} onChange={handleChange} placeholder="Seu Nome" />
                                        <label htmlFor="name" className="animated-label">Seu Nome</label>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        <div className="input-group">
                                            <input type="email" name="email" id="email" required className={formElementClasses} value={formData.email} onChange={handleChange} placeholder="Seu E-mail" />
                                            <label htmlFor="email" className="animated-label">Seu E-mail</label>
                                        </div>
                                        <div className="input-group">
                                            <input type="tel" name="whatsapp" id="whatsapp" required className={formElementClasses} placeholder="(XX) XXXXX-XXXX" value={formData.whatsapp} onChange={handleChange} />
                                            <label htmlFor="whatsapp" className="animated-label">Seu WhatsApp</label>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {step === 2 && (
                                <div className="space-y-10 animate-fade-in-up">
                                    <h2 className="font-armstrong text-3xl uppercase text-heading">Passo 2: Detalhes do Projeto</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                        <div className="input-group select-wrapper">
                                            <select name="projectType" id="projectType" required className={formElementClasses} value={formData.projectType} onChange={handleChange}>
                                                <option value="" disabled></option>
                                                <option value="Construção">Construção</option>
                                                <option value="Reforma">Reforma</option>
                                                <option value="Comercial">Comercial</option>
                                            </select>
                                            <label htmlFor="projectType" className="animated-label">Tipo de Projeto</label>
                                        </div>
                                        <div className="input-group select-wrapper">
                                            <select name="service" id="service" required className={formElementClasses} value={formData.service} onChange={handleChange}>
                                                <option value="" disabled></option>
                                                <option value="Janelas">Janelas de Alumínio</option>
                                                <option value="Portas">Portas de Alumínio</option>
                                                <option value="Estruturas">Estruturas Especiais</option>
                                                <option value="Manutencao">Manutenção</option>
                                            </select>
                                            <label htmlFor="service" className="animated-label">Serviço de Interesse</label>
                                        </div>
                                    </div>
                                    <div className="input-group">
                                        <textarea name="message" id="message" rows={4} required className={formElementClasses} placeholder="Descreva sua necessidade..." value={formData.message} onChange={handleChange}></textarea>
                                        <label htmlFor="message" className="animated-label">Sua Mensagem</label>
                                    </div>
                                </div>
                            )}

                            {step === 3 && (
                                <div className="space-y-10 animate-fade-in-up">
                                    <h2 className="font-armstrong text-3xl uppercase text-heading">Passo 3: Anexos e Finalização</h2>
                                    <p className="text-body/80">Se tiver uma planta, projeto ou foto, você pode anexar aqui. Isso nos ajuda a criar um orçamento mais preciso.</p>
                                    <div>
                                        <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-lg font-medium text-primary/80 hover:text-primary focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary flex items-center justify-center border-2 border-dashed border-slate-300 p-6 transition-colors">
                                            <PaperClipIcon className="w-6 h-6 mr-3" />
                                            <span className="text-lg">{fileName || 'Anexar Planta ou Foto'}</span>
                                            <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} />
                                        </label>
                                    </div>
                                </div>
                            )}

                            {step === 4 && (
                                <div className="text-center animate-fade-in-up py-10">
                                    <CheckCircleIcon className="w-24 h-24 text-primary mx-auto mb-6"/>
                                    <h2 className="font-armstrong text-4xl uppercase text-heading mb-4">Solicitação Enviada!</h2>
                                    <p className="text-body/80 text-lg max-w-lg mx-auto">Obrigado pelo seu contato. Recebemos sua solicitação e um de nossos especialistas entrará em contato em breve pelo WhatsApp ou e-mail fornecido.</p>
                                </div>
                            )}

                            {step < 4 && (
                                <div className="mt-12 flex justify-between items-center">
                                    <button type="button" onClick={prevStep} className={`font-bold text-body/80 transition-opacity duration-300 ${step === 1 ? 'opacity-0 pointer-events-none' : 'opacity-100 hover:text-primary'}`}>
                                        Voltar
                                    </button>
                                    {step < 3 ? (
                                        <button type="button" onClick={nextStep} className="inline-flex items-center bg-primary text-white font-bold font-poppins text-lg uppercase px-10 py-4 rounded-full transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl shimmer-effect">
                                            Avançar <ArrowRightIcon className="w-5 h-5 ml-2"/>
                                        </button>
                                    ) : (
                                        <button type="submit" className="bg-primary text-white font-bold font-poppins text-lg uppercase px-10 py-4 rounded-full transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl shimmer-effect">
                                            Enviar Solicitação
                                        </button>
                                    )}
                                </div>
                            )}
                        </form>
                    </div>

                    {/* Info Column */}
                    <div className="lg:col-span-1 space-y-8 mt-10 lg:mt-0">
                         <div className="bg-soft-gray p-8 rounded-3xl">
                             <h3 className="font-armstrong text-2xl uppercase text-heading mb-4">Escolha de Arquitetos e Construtoras</h3>
                             <p className="text-body/80">Nossa precisão e compromisso com a qualidade nos tornam o parceiro ideal para projetos que exigem o máximo de performance e estética.</p>
                         </div>
                        <div className="p-8">
                             <h3 className="font-armstrong text-2xl uppercase text-heading mb-6">Contato Direto</h3>
                            <ul className="space-y-6 text-body text-lg">
                                <li className="flex items-start">
                                    <LocationIcon className="w-6 h-6 mr-4 mt-1 text-primary flex-shrink-0" />
                                    <span>Rua Exemplo, 123, Cidade, Estado, CEP 00000-000</span>
                                </li>
                                <li className="flex items-center">
                                    <PhoneIcon className="w-6 h-6 mr-4 text-primary flex-shrink-0" />
                                    <a href="tel:+5511999999999" className="hover:text-primary transition-colors duration-300">+55 (11) 99999-9999</a>
                                </li>
                                <li className="flex items-center">
                                    <MailIcon className="w-6 h-6 mr-4 text-primary flex-shrink-0" />
                                    <a href="mailto:contato@hceesquadrias.com.br" className="hover:text-primary transition-colors duration-300">contato@hceesquadrias.com.br</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;