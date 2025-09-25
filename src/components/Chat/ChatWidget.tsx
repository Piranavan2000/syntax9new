import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, User } from 'lucide-react';

type ChatMessage = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  ts: number;
};

type BackendResponse = {
  greeting?: string;
  reply?: string;
  rememberedName?: string | null;
};

interface ChatWidgetProps {
  currentPage?: string; 
}


async function callBackend(prompt: string, sessionId: string): Promise<BackendResponse> {
  try {
    const resp = await fetch('https://api.syntaxmania.com/api/syntax9-chat/ask', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-session-id': sessionId
      },
      body: JSON.stringify({ message: prompt })
    });

    let raw: any = {};
    try {
      raw = await resp.json();
    } catch {
      raw = {};
    }

    const body =
      raw && typeof raw === 'object' && raw.data && typeof raw.data === 'object'
        ? raw.data
        : raw;

    const result: BackendResponse = {
      greeting: body?.greeting ?? raw?.greeting,
      reply:
        body?.reply ??
        body?.message ??
        body?.text ??
        raw?.reply ??
        raw?.message ??
        raw?.text,
      rememberedName:
        body?.rememberedName ??
        body?.name ??
        raw?.rememberedName ??
        raw?.name ??
        null
    };

    if (!resp.ok) throw new Error('Bad response');
    if (!result.greeting && !result.reply) throw new Error('Empty reply');

    return result;
  } catch (err) {
    console.error('Chat backend error:', err);
    return { reply: 'Sorry, I’m having trouble right now. Please try again.' };
  }
}

const ChatWidget: React.FC<ChatWidgetProps> = ({ currentPage }) => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  // Session handling and friendly header
  const [sessionId, setSessionId] = useState<string>('');
  const [rememberedName, setRememberedName] = useState<string | null>(null);
  const bootstrappedRef = useRef(false);

  // Initialize from localStorage once
  useEffect(() => {
    const savedName = localStorage.getItem('s9_user_name');
    if (savedName) setRememberedName(savedName);

    let sid = localStorage.getItem('s9_chat_session_id');
    if (!sid) {
      sid = crypto.randomUUID();
      localStorage.setItem('s9_chat_session_id', sid);
    }
    setSessionId(sid);
  }, []);

  useEffect(() => {
    if (!open) {
      bootstrappedRef.current = false;
    }
  }, [open]);

  useEffect(() => {
    if (!open || bootstrappedRef.current || !sessionId) return;
    bootstrappedRef.current = true;

    const ts = Date.now();
    const userHi: ChatMessage = { id: crypto.randomUUID(), role: 'user', content: 'hi', ts };
    setMessages((m) => [...m, userHi]);

    (async () => {
      const data = await callBackend('hi', sessionId);

      if (data.rememberedName) {
        setRememberedName(data.rememberedName);
        localStorage.setItem('s9_user_name', data.rememberedName);
      }

      const toAdd: ChatMessage[] = [];
      if (data.greeting) {
        toAdd.push({ id: crypto.randomUUID(), role: 'assistant', content: data.greeting, ts: Date.now() });
      }
      if (data.reply) {
        toAdd.push({ id: crypto.randomUUID(), role: 'assistant', content: data.reply, ts: Date.now() });
      }

      if (toAdd.length > 0) {
        setMessages((m) => [...m, ...toAdd]);
      } else {
        setMessages((m) => [
          ...m,
          {
            id: crypto.randomUUID(),
            role: 'assistant',
            content: 'Hello! How can I help you with Syntax9 today?',
            ts: Date.now()
          }
        ]);
      }
    })();
  }, [open, sessionId]);

  // Home-page "nudge" to make the assistant visible
  const [showNudge, setShowNudge] = useState(false);
  useEffect(() => {
    const key = 's9_chat_nudge_v1';
    const seen = localStorage.getItem(key);
    if (currentPage === 'home' && !seen) {
      setShowNudge(true);
      const t = setTimeout(() => {
        setShowNudge(false);
        localStorage.setItem(key, '1');
      }, 6000);
      return () => clearTimeout(t);
    }
  }, [currentPage]);

  const endRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || busy) return;

    setInput('');

    // Append user's message
    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: 'user', content: text, ts: Date.now() };
    setMessages((m) => [...m, userMsg]);
    setBusy(true);

    // Call backend with session header
    const data = await callBackend(text, sessionId);

    if (data.rememberedName) {
      setRememberedName(data.rememberedName);
      localStorage.setItem('s9_user_name', data.rememberedName);
    }

    const toAdd: ChatMessage[] = [];
    if (data.greeting) {
      toAdd.push({ id: crypto.randomUUID(), role: 'assistant', content: data.greeting, ts: Date.now() });
    }
    if (data.reply) {
      toAdd.push({ id: crypto.randomUUID(), role: 'assistant', content: data.reply, ts: Date.now() });
    }
    if (toAdd.length === 0) {
      toAdd.push({
        id: crypto.randomUUID(),
        role: 'assistant',
        content: 'Sorry, I’m having trouble right now. Please try again.',
        ts: Date.now()
      });
    }

    setMessages((m) => [...m, ...toAdd]);
    setBusy(false);
  }, [input, busy, sessionId]);

  const hint = useMemo(() => 'Chat', []);

  return (
    <>
      {/* Floating button + halo pulses */}
      <div className="fixed z-50 safe-fixed">
        {/* Pulsing halos */}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -m-1 rounded-full"
          initial={{ opacity: 0.0, scale: 0.9 }}
          animate={{ opacity: [0.25, 0], scale: [1, 1.7] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
          style={{ background: 'radial-gradient(50% 50% at 50% 50%, rgba(239,68,68,0.35) 0%, rgba(239,68,68,0) 70%)' }}
        />
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -m-1 rounded-full"
          initial={{ opacity: 0.0, scale: 0.9 }}
          animate={{ opacity: [0.18, 0], scale: [1, 2] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut', delay: 0.4 }}
          style={{ background: 'radial-gradient(50% 50% at 50% 50%, rgba(239,68,68,0.28) 0%, rgba(239,68,68,0) 70%)' }}
        />

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          onClick={() => setOpen(true)}
          aria-label="Open chat"
          className="relative rounded-full bg-gradient-to-r from-red-600 to-red-500 text-white p-3 sm:p-4 shadow-lg hover:shadow-red-500/25"
        >
          <lottie-player
            src="/Chatbot.json"
            background="transparent"
            speed="2"
            loop
            autoplay
            style={{ width: 48, height: 48 }}
          ></lottie-player>
        </motion.button>

        

        {/* Home-page nudge bubble */}
        <AnimatePresence>
          {showNudge && currentPage === 'home' && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="absolute -top-14 right-0 max-w-[260px] rounded-2xl border border-black/10 bg-white text-black px-3 py-2 shadow-xl"
            >
              <div className="text-xs font-medium">Chat with us</div>
              <div className="text-[11px] text-black/70">Ask about services, pricing, or how to contact us.</div>
              <button
                onClick={() => setShowNudge(false)}
                aria-label="Dismiss"
                className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-black text-white flex items-center justify-center text-[10px]"
              >
                <X className="w-3 h-3" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[94vw] sm:w-[92vw] max-w-sm rounded-2xl border border-white/10 bg-black/85 backdrop-blur-md shadow-2xl safe-area-br"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div className="h-12 w-12 rounded-full bg-gradient-to-r from-red-600 to-red-500 flex items-center justify-center overflow-hidden">
                  <lottie-player
                    src="/Chatbot.json"
                    background="transparent"
                    speed="1"
                    loop
                    autoplay
                    style={{ width: 48, height: 48 }}
                  ></lottie-player>
                </div>
                <div className="text-sm font-medium text-white">Syntax9 Assistant</div>
                <div className="ml-2 text-[10px] text-gray-400">{hint}</div>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close chat" className="text-white/70 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="max-h-[50vh] overflow-y-auto p-3 space-y-3">
              {messages.map((m) => (
                <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-white text-black'
                        : 'bg-white/[0.04] border border-white/10 text-white'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      {m.role === 'user' ? (
                        <User className="w-3.5 h-3.5 opacity-70" />
                      ) : (
                        <Bot className="w-3.5 h-3.5 opacity-70" />
                      )}
                      <span className="text-[10px] opacity-60">{new Date(m.ts).toLocaleTimeString()}</span>
                    </div>
                    <div style={{ whiteSpace: 'pre-wrap' }}>{m.content}</div>
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="p-3 border-t border-white/10 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about services, pricing, or contact"
                className="flex-1 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-white/30"
              />
              <button
                type="submit"
                disabled={busy || input.trim().length === 0}
                className="inline-flex items-center gap-1 rounded-xl px-3 py-2 bg-white text-black disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span className="text-sm">Send</span>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatWidget;