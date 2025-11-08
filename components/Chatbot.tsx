import React, { useState, useEffect, useRef } from 'react';
import { CloseIcon, ChatBubbleOvalLeftEllipsisIcon, SendIcon } from './icons';
import { Link } from 'react-router-dom';


type Message = {
    sender: 'bot' | 'user';
    text: string;
    quickReplies?: string[];
    isInput?: boolean;
    inputType?: 'text' | 'email' | 'tel';
};

type Step = 'start' | 'collectName' | 'collectEmail' | 'collectWhatsapp' | 'collectProjectType' | 'collectDescription' | 'endQuote' | 'humanTalk' | 'services' | 'servicesResponse';

const TypingIndicator: React.FC = () => (
    <div className="flex justify-start animate-fade-in-up">
        <div className="bg-slate-200 text-body rounded-t-2xl rounded-br-2xl px-4 py-3 flex items-center space-x-1.5">
            <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
            <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
            <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
        </div>
    </div>
);

const Chatbot: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([]);
    const [currentStep, setCurrentStep] = useState<Step>('start');
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const chatBodyRef = useRef<HTMLDivElement>(null);

    const initialMessage: Message = {
        sender: 'bot',
        text: 'Olá! Sou o assistente virtual da HCE. Como posso direcionar seu atendimento?',
        quickReplies: ['🚀 Pedir Orçamento', '⚙️ Nossos Serviços', '💬 Falar com Humano'],
    };

    const addMessageWithTyping = (newMessage: Message, delay = 500) => {
        setIsTyping(true);
        setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, newMessage]);
        }, delay + 500);
    };

    const scrollToBottom = () => {
        chatBodyRef.current?.scrollTo({ top: chatBodyRef.current.scrollHeight, behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages, isTyping]);
    
    useEffect(() => {
        if (isOpen && messages.length === 0) {
            addMessageWithTyping(initialMessage, 300);
        }
    }, [isOpen]);

    const handleQuickReply = (reply: string) => {
        const userMessage: Message = { sender: 'user', text: reply };
        setMessages(prev => [...prev, userMessage]);
        
        setMessages(prev => {
            const lastBotMsgIndex = prev.map(msg => msg.sender).lastIndexOf('bot');
            if (lastBotMsgIndex !== -1) {
                const newMessages = [...prev];
                newMessages[lastBotMsgIndex] = { ...newMessages[lastBotMsgIndex], quickReplies: [] };
                return newMessages;
            }
            return prev;
        });

        if (currentStep === 'collectProjectType') {
            setCurrentStep('collectDescription');
            addMessageWithTyping({ sender: 'bot', text: `Entendido. Descreva brevemente sua necessidade.`, isInput: true, inputType: 'text' });
            return;
        }

        switch (reply) {
            case '🚀 Pedir Orçamento':
                setCurrentStep('collectName');
                addMessageWithTyping({ sender: 'bot', text: 'Perfeito. Para começar, qual o seu nome?', isInput: true, inputType: 'text' });
                break;
            case '⚙️ Nossos Serviços':
                 setCurrentStep('services');
                 addMessageWithTyping({ sender: 'bot', text: 'Sobre qual de nossas soluções você gostaria de saber mais?', quickReplies: ['Janelas', 'Portas', 'Estruturas'] });
                break;
            case '💬 Falar com Humano':
                setCurrentStep('humanTalk');
                 addMessageWithTyping({ sender: 'bot', text: 'Sem problemas. Nosso time técnico está disponível no WhatsApp.' });
                 addMessageWithTyping({ sender: 'bot', text: `[Clique aqui para iniciar no WhatsApp](https://wa.me/5511999999999?text=Olá,%20vim%20do%20site%20e%20gostaria%20de%20falar%20com%20um%20especialista.)` }, 1000);
                break;
            case 'Janelas':
            case 'Portas':
            case 'Estruturas':
                 setCurrentStep('servicesResponse');
                 addMessageWithTyping({ sender: 'bot', text: `Temos diversas opções em ${reply}. Você pode ver todos os detalhes em nossa página de serviços.` });
                 addMessageWithTyping({sender: 'bot', text: `[Ver página de serviços](/servicos)`}, 1000)
                 break;
        }
    };
    
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(e.target.value);
    };

    const handleInputSubmit = () => {
        if (inputValue.trim() === '') return;
        const userMessage: Message = { sender: 'user', text: inputValue };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');

        setMessages(prev => {
            const lastBotMsgIndex = prev.map(msg => msg.sender).lastIndexOf('bot');
            if (lastBotMsgIndex !== -1) {
                const newMessages = [...prev];
                newMessages[lastBotMsgIndex] = { ...newMessages[lastBotMsgIndex], isInput: false };
                return newMessages;
            }
            return prev;
        });

        switch (currentStep) {
            case 'collectName':
                setCurrentStep('collectEmail');
                addMessageWithTyping({ sender: 'bot', text: `Obrigado. Qual o seu melhor e-mail?`, isInput: true, inputType: 'email' });
                break;
            case 'collectEmail':
                setCurrentStep('collectWhatsapp');
                addMessageWithTyping({ sender: 'bot', text: `E seu WhatsApp para contato?`, isInput: true, inputType: 'tel' });
                break;
            case 'collectWhatsapp':
                setCurrentStep('collectProjectType');
                addMessageWithTyping({ sender: 'bot', text: `Qual o tipo do seu projeto?`, quickReplies: ['Construção', 'Reforma', 'Comercial'] });
                break;
             case 'collectDescription':
                setCurrentStep('endQuote');
                addMessageWithTyping({ sender: 'bot', text: `Excelente. Sua solicitação foi registrada. Um especialista HCE entrará em contato em breve. Obrigado!` });
                break;
        }
    };
    
    const renderMessageContent = (text: string) => {
        const linkRegex = /\[(.*?)\]\((.*?)\)/g;
        const parts = text.split(linkRegex);
        return parts.map((part, index) => {
            if (index % 3 === 1) {
                const url = parts[index + 1];
                if (url.startsWith('https')) {
                     return <a key={index} href={url} target="_blank" rel="noopener noreferrer" className="text-accent font-bold underline">{part}</a>;
                }
                return <Link key={index} to={url} className="text-accent font-bold underline" onClick={() => setIsOpen(false)}>{part}</Link>;
            } else if (index % 3 === 0) {
                return part;
            }
            return null;
        });
    };

    return (
        <>
            <div className="fixed bottom-6 right-6 z-50">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-16 h-16 bg-gradient-to-br from-primary to-slate-800 rounded-full text-white shadow-2xl flex items-center justify-center z-10 transform hover:scale-110 transition-transform duration-300 ease-in-out"
                    aria-label={isOpen ? "Fechar chat" : "Abrir chat"}
                >
                    {isOpen ? <CloseIcon className="w-8 h-8" /> : <ChatBubbleOvalLeftEllipsisIcon className="w-8 h-8" />}
                </button>
            </div>
            
            <div className={`fixed bottom-24 right-6 w-80 md:w-96 h-[500px] rounded-4xl z-50 flex flex-col transition-all duration-500 ease-in-out origin-bottom-right chatbot-glass ${isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}`}>
                <header className="bg-primary/5 p-4 rounded-t-4xl flex items-center shadow-md backdrop-blur-sm">
                    <img src="https://i.imgur.com/spMimAM.png" alt="Logo" className="h-8 mr-3" />
                    <div>
                        <h3 className="font-bold text-primary">Assistente HCE</h3>
                        <p className="text-xs text-primary/80">Online</p>
                    </div>
                </header>

                <div ref={chatBodyRef} className="flex-1 p-4 overflow-y-auto space-y-4">
                    {messages.map((msg, index) => (
                        <div key={index} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
                            <div className={`max-w-xs md:max-w-sm px-4 py-3 shadow-sm ${msg.sender === 'user' ? 'bg-primary text-white rounded-t-2xl rounded-bl-2xl' : 'bg-white text-body rounded-t-2xl rounded-br-2xl'}`}>
                                <p className="text-sm">{renderMessageContent(msg.text)}</p>
                            </div>
                        </div>
                    ))}
                    {isTyping && <TypingIndicator />}
                </div>

                <div className="p-2 border-t border-white/20">
                    {messages[messages.length - 1]?.quickReplies && messages[messages.length - 1]?.quickReplies!.length > 0 && !isTyping && (
                        <div className="flex flex-wrap gap-2 p-2 justify-center animate-fade-in-up">
                            {messages[messages.length - 1]?.quickReplies?.map((reply, i) => (
                                <button key={i} onClick={() => handleQuickReply(reply)} className="bg-white/50 text-primary text-sm px-4 py-2 rounded-full hover:bg-white transition-colors duration-300 font-semibold border border-white/30 backdrop-blur-sm">
                                    {reply}
                                </button>
                            ))}
                        </div>
                    )}
                     {messages.some(m => m.isInput) && !isTyping && (
                        <div className="flex items-center p-2 animate-fade-in-up">
                            <input
                                type={messages.find(m => m.isInput)?.inputType || 'text'}
                                value={inputValue}
                                onChange={handleInputChange}
                                onKeyPress={(e) => e.key === 'Enter' && handleInputSubmit()}
                                className="flex-1 px-4 py-3 border-2 border-transparent bg-white/70 rounded-full focus:ring-2 focus:ring-primary focus:outline-none focus:border-transparent text-sm text-primary placeholder:text-slate-500"
                                placeholder="Digite sua resposta..."
                                autoFocus
                            />
                            <button onClick={handleInputSubmit} className="ml-2 p-3 bg-primary text-white rounded-full hover:opacity-90 transition-opacity" aria-label="Enviar">
                                <SendIcon className="w-5 h-5"/>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default Chatbot;