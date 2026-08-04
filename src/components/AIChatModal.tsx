import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bot,
  X,
  Send,
  Sparkles,
  RefreshCw,
  Copy,
  Check,
  Globe,
  ShieldAlert,
  HeartPulse,
  MapPin,
  WifiOff,
  Trophy,
  User,
  ExternalLink,
  ChevronDown
} from 'lucide-react';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  isFallback?: boolean;
}

interface AIChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QUICK_PROMPTS = [
  { label: '📍 Parcours 17 km', prompt: 'Quel est le parcours de la randonnée et les points de départ/arrivée ?' },
  { label: '🏥 Santé Reproductive (SR)', prompt: 'Quels sont les services de santé reproductive et de dépistage proposés ?' },
  { label: '🛡️ Numéro Vert VBG (116)', prompt: 'Comment fonctionne le Numéro Vert 116 et l’assistance VBG au Sénégal ?' },
  { label: '📶 Mode Hors-Ligne', prompt: 'Comment fonctionne la synchronisation hors-ligne avec la PWA ?' },
  { label: '🏆 XP & Certificat', prompt: 'Comment débloquer les badges, accumuler des points XP et obtenir le certificat ?' },
];

export const AIChatModal: React.FC<AIChatModalProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      role: 'model',
      text: "Salam ! Je suis **Awa**, ton Assistante IA officielle pour la **UNFPA Connected Walk Dakar 2026**.\n\nJe suis là pour répondre à toutes tes questions sur les **17 ODD**, le **parcours de 17 km**, la **santé reproductive (SR)**, la **protection contre les VBG**, le **mode hors-ligne** et ton **passeport numérique**.\n\nComment puis-je t'aider aujourd'hui ?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setTimeout(() => {
        inputRef.current?.focus();
      }, 200);
    }
  }, [isOpen, messages]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputText).trim();
    if (!query || isLoading) return;

    const userMessageId = `user-${Date.now()}`;
    const userMsg: ChatMessage = {
      id: userMessageId,
      role: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInputText('');
    setIsLoading(true);

    try {
      // Send conversation history to backend Gemini endpoint
      const formattedHistory = newHistory.slice(-8).map((m) => ({
        role: m.role,
        content: m.text,
      }));

      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: query,
          history: formattedHistory,
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP error ${res.status}`);
      }

      const data = await res.json();
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'model',
        text: data.reply || "Je n'ai pas pu générer de réponse. Veuillez réessayer.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isFallback: data.isFallback,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      // Friendly fallback message if server communication fails
      const fallbackMsg: ChatMessage = {
        id: `bot-fallback-${Date.now()}`,
        role: 'model',
        text: "🌟 **UNFPA Connected Walk Dakar 2026 :**\n\n- 📍 **Parcours :** 17 km du Monument de la Renaissance à l'Esplanade UCAD 2.\n- 🏥 **Santé Reproductive (SR) :** Stand au Checkpoint #3 avec dépistage et conseils jeunes.\n- 🛡️ **VBG & Urgence :** Numéro Vert gratuit **116** (24h/24, anonyme).\n- 📶 **Mode Offline :** Vos scans et quiz sont sauvegardés automatiquement sur votre appareil !",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isFallback: true,
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        role: 'model',
        text: "Conversation réinitialisée. Posez-moi n'importe quelle question sur l'événement UNFPA Connected Walk !",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Helper to format text with bold, bullet points and links
  const renderFormattedText = (raw: string) => {
    const lines = raw.split('\n');
    return (
      <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
        {lines.map((line, idx) => {
          if (!line.trim()) {
            return <div key={idx} className="h-1" />;
          }

          // Format bold **text**
          const parts = line.split(/(\*\*.*?\*\*)/g);
          const formattedLine = parts.map((part, pIdx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={pIdx} className="font-extrabold text-[#006097]">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            return part;
          });

          if (line.trim().startsWith('- ') || line.trim().startsWith('• ')) {
            return (
              <div key={idx} className="flex items-start space-x-2 pl-1">
                <span className="text-[#00875a] font-bold text-xs mt-0.5">•</span>
                <span>{formattedLine}</span>
              </div>
            );
          }

          return <p key={idx}>{formattedLine}</p>;
        })}
      </div>
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs">
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col h-[85vh] sm:h-[650px] max-h-[92vh] border border-[#e2e2e2] overflow-hidden"
          >
            {/* Header */}
            <div className="bg-linear-to-r from-[#006097] to-[#00875a] text-white p-3.5 sm:p-4 flex items-center justify-between shadow-md shrink-0">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-black border border-white/30 text-white shadow-inner">
                    <Bot className="w-6 h-6" />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <h2 className="font-extrabold text-sm sm:text-base tracking-tight leading-none">Awa • IA UNFPA</h2>
                    <span className="bg-white/25 text-white text-[9px] font-black uppercase px-2 py-0.5 rounded-full border border-white/30">
                      Gemini 3.6
                    </span>
                  </div>
                  <p className="text-[11px] text-white/90 font-medium">Guide Officiel Randonnée 17 ODD</p>
                </div>
              </div>

              <div className="flex items-center space-x-1">
                <button
                  onClick={handleClearChat}
                  title="Réinitialiser la discussion"
                  className="p-2 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Quick Context Prompt Pills */}
            <div className="bg-[#f4f8fa] border-b border-[#e2e2e2] px-3 py-2 shrink-0 overflow-x-auto no-scrollbar flex items-center space-x-1.5">
              <span className="text-[10px] font-extrabold text-[#707882] uppercase shrink-0 mr-1 flex items-center space-x-1">
                <Sparkles className="w-3 h-3 text-[#ffba4b]" />
                <span>Suggestions :</span>
              </span>
              {QUICK_PROMPTS.map((qp, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(qp.prompt)}
                  disabled={isLoading}
                  className="text-[11px] font-bold bg-white text-[#006097] border border-[#d2e3fc] px-2.5 py-1 rounded-xl whitespace-nowrap hover:bg-[#e6f3fa] transition-colors shadow-2xs shrink-0 disabled:opacity-50"
                >
                  {qp.label}
                </button>
              ))}
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3.5 bg-[#f9fbfd] no-scrollbar">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-end space-x-2 ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    {!isUser && (
                      <div className="w-7 h-7 rounded-xl bg-[#006097] text-white flex items-center justify-center shrink-0 mb-1 shadow-2xs">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}

                    <div
                      className={`max-w-[85%] sm:max-w-[80%] rounded-2xl p-3 sm:p-3.5 shadow-2xs text-xs sm:text-sm ${
                        isUser
                          ? 'bg-[#006097] text-white rounded-br-xs'
                          : 'bg-white text-[#1b1b1b] border border-[#e2e2e2] rounded-bl-xs'
                      }`}
                    >
                      {renderFormattedText(msg.text)}

                      <div
                        className={`flex items-center justify-between pt-1.5 mt-1 border-t ${
                          isUser ? 'border-white/20 text-white/70' : 'border-slate-100 text-[#707882]'
                        } text-[10px] font-medium`}
                      >
                        <span>{msg.timestamp}</span>
                        {!isUser && (
                          <div className="flex items-center space-x-1.5">
                            {msg.isFallback && (
                              <span className="text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-md font-bold">
                                Hors-ligne
                              </span>
                            )}
                            <button
                              onClick={() => handleCopyText(msg.id, msg.text)}
                              title="Copier le texte"
                              className="hover:text-[#006097] p-0.5"
                            >
                              {copiedId === msg.id ? (
                                <Check className="w-3.5 h-3.5 text-[#00875a]" />
                              ) : (
                                <Copy className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {isUser && (
                      <div className="w-7 h-7 rounded-xl bg-[#00875a] text-white flex items-center justify-center shrink-0 mb-1 shadow-2xs">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Typing Indicator */}
              {isLoading && (
                <div className="flex items-end space-x-2 justify-start">
                  <div className="w-7 h-7 rounded-xl bg-[#006097] text-white flex items-center justify-center shrink-0 shadow-2xs">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-white border border-[#e2e2e2] rounded-2xl rounded-bl-xs p-3 shadow-2xs flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#006097] animate-bounce" />
                    <span className="w-2 h-2 rounded-full bg-[#00875a] animate-bounce [animation-delay:0.2s]" />
                    <span className="w-2 h-2 rounded-full bg-[#ba0030] animate-bounce [animation-delay:0.4s]" />
                    <span className="text-xs text-[#707882] font-semibold pl-1.5">Awa réfléchit...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <div className="p-3 bg-white border-t border-[#e2e2e2] shrink-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center space-x-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Posez votre question (ex: parcours, ODD 3, VBG, XP...)"
                  disabled={isLoading}
                  className="flex-1 bg-[#f4f8fa] border border-[#d2dbe2] focus:border-[#006097] focus:bg-white rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1b1b1b] placeholder:text-[#707882] outline-none transition-all"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim() || isLoading}
                  className="bg-[#006097] hover:bg-[#004e7c] text-white p-2.5 rounded-2xl shadow-xs disabled:opacity-40 disabled:hover:bg-[#006097] transition-all flex items-center justify-center shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
              <div className="flex items-center justify-between text-[10px] text-[#707882] px-1 pt-1.5">
                <span>IA ancrée sur les données UNFPA Sénégal</span>
                <span className="text-[#ba0030] font-bold">Urgence VBG : 116</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
