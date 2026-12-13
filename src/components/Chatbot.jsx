import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Car, Bus, Crown, MapPin, Camera, Phone } from 'lucide-react'
import { supabase, whatsappLink, telLink } from '../lib/supabase'

const quickOptions = [
  { label: 'Book Taxi', icon: Car, value: 'book_taxi' },
  { label: 'Tempo Traveller', icon: Bus, value: 'tempo' },
  { label: 'Urbania', icon: Crown, value: 'urbania' },
  { label: 'Outstation', icon: MapPin, value: 'outstation' },
  { label: 'Sightseeing', icon: Camera, value: 'sightseeing' },
  { label: 'Contact', icon: Phone, value: 'contact' },
]

const steps = ['name', 'phone', 'pickup', 'destination', 'date', 'passengers', 'vehicle', 'done']

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Namaste! I'm Amit Travels Assistant. How can I help you today?" }
  ])
  const [collecting, setCollecting] = useState(null)
  const [stepIdx, setStepIdx] = useState(0)
  const [data, setData] = useState({ name: '', phone: '', pickup: '', destination: '', date: '', passengers: '', vehicle: '' })
  const [input, setInput] = useState('')
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const addMessage = (from, text) => {
    setMessages((prev) => [...prev, { from, text }])
  }

  const startCollection = (option) => {
    setCollecting(option)
    setStepIdx(0)
    setData({ name: '', phone: '', pickup: '', destination: '', date: '', passengers: '', vehicle: '' })
    addMessage('bot', "Great! I'll help you with that. Let me collect some details. What is your name?")
  }

  const handleQuickOption = (opt) => {
    addMessage('user', opt.label)
    if (opt.value === 'contact') {
      addMessage('bot', `You can reach us at:\n📞 +91 97524 77577\n💬 WhatsApp: Click here ${whatsappLink()}\n🕐 Open 24 Hours\n📍 Niranjan Vihar, University Road, Jabalpur`)
      return
    }
    startCollection(opt.value)
  }

  const handleSend = async () => {
    if (!input.trim() || !collecting) {
      if (!collecting && input.trim()) {
        addMessage('user', input)
        addMessage('bot', "I'd be happy to help! Please select an option below, or call us at +91 97524 77577.")
        setInput('')
      }
      return
    }

    const value = input.trim()
    addMessage('user', value)
    setInput('')

    const step = steps[stepIdx]
    const newData = { ...data, [step]: value }
    setData(newData)

    const nextIdx = stepIdx + 1
    setStepIdx(nextIdx)

    const prompts = {
      phone: "Thank you! What is your phone number?",
      pickup: "Got it! Where would you like to be picked up?",
      destination: "Great! What is your destination?",
      date: "Perfect! What date would you like to travel?",
      passengers: "Noted! How many passengers?",
      vehicle: "Thanks! Which vehicle do you prefer? (Swift Dzire, Ertiga, Innova Crysta, Tempo Traveller, Force Urbania)",
    }

    if (nextIdx < steps.length - 1) {
      addMessage('bot', prompts[steps[nextIdx]] || "Next step...")
    } else {
      // Save lead and provide WhatsApp link
      const payload = {
        name: newData.name,
        phone: newData.phone,
        pickup: newData.pickup,
        destination: newData.destination,
        travel_date: newData.date || null,
        passengers: newData.passengers ? parseInt(newData.passengers) : null,
        vehicle_type: newData.vehicle,
        trip_type: collecting === 'urbania' ? 'Outstation' : collecting === 'tempo' ? 'Outstation' : collecting === 'outstation' ? 'Outstation' : 'Local',
        source: 'chatbot',
      }
      await supabase.from('leads').insert(payload)

      const waMsg = `Hello Amit Travels, I want to book a taxi.\nName: ${newData.name}\nPhone: ${newData.phone}\nPickup: ${newData.pickup}\nDestination: ${newData.destination}\nDate: ${newData.date}\nPassengers: ${newData.passengers}\nVehicle: ${newData.vehicle}`
      addMessage('bot', `Thank you ${newData.name}! Your details have been received. Click below to complete your booking on WhatsApp.\n\n👉 Click here to book: ${whatsappLink(waMsg)}\n\nOr call us: ${telLink()}`)
      setCollecting(null)
    }
  }

  return (
    <>
      <button className={`chatbot-toggle ${open ? 'open' : ''}`} onClick={() => setOpen(!open)} aria-label="Chat assistant">
        {open ? <X size={24} /> : <MessageCircle size={24} />}
        {!open && <span className="chatbot-badge" />}
      </button>

      {open && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <div className="chatbot-avatar"><MessageCircle size={18} /></div>
              <div>
                <div className="chatbot-title">Amit Travels Assistant</div>
                <div className="chatbot-status">Online · Replies instantly</div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="chatbot-close"><X size={18} /></button>
          </div>

          <div className="chatbot-messages" ref={scrollRef}>
            {messages.map((msg, i) => (
              <div key={i} className={`chat-msg ${msg.from}`}>
                <div className="chat-bubble">{msg.text}</div>
              </div>
            ))}
          </div>

          {!collecting && (
            <div className="chatbot-quick">
              {quickOptions.map((opt) => (
                <button key={opt.value} className="quick-btn" onClick={() => handleQuickOption(opt)}>
                  <opt.icon size={14} /> {opt.label}
                </button>
              ))}
            </div>
          )}

          <div className="chatbot-input">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder={collecting ? "Type your answer..." : "Select an option above..."}
              disabled={!collecting && !input.trim()}
            />
            <button onClick={handleSend} className="chatbot-send" disabled={!collecting && !input.trim()}>
              <Send size={18} />
            </button>
          </div>
        </div>
      )}

      <style>{`
        .chatbot-toggle {
          position: fixed;
          right: 20px;
          bottom: 140px;
          z-index: 1000;
          width: 56px; height: 56px;
          border-radius: 50%;
          background: var(--navy-800);
          color: var(--gold-500);
          display: flex; align-items: center; justify-content: center;
          box-shadow: var(--shadow-lg);
          cursor: pointer;
          transition: all 0.3s;
          border: none;
        }
        .chatbot-toggle:hover { transform: scale(1.08); }
        .chatbot-toggle.open { background: var(--gray-700); color: var(--white); }
        .chatbot-badge {
          position: absolute;
          top: 2px; right: 4px;
          width: 12px; height: 12px;
          background: var(--green-500);
          border-radius: 50%;
          border: 2px solid var(--navy-800);
          animation: pulse 2s infinite;
        }
        @media (max-width: 768px) {
          .chatbot-toggle { bottom: 134px; right: 16px; }
        }
        .chatbot-window {
          position: fixed;
          right: 20px;
          bottom: 210px;
          z-index: 1001;
          width: 360px;
          max-width: calc(100vw - 40px);
          height: 480px;
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-xl);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          animation: slideInRight 0.3s;
        }
        @media (max-width: 768px) {
          .chatbot-window {
            right: 16px;
            bottom: 200px;
            width: calc(100vw - 32px);
            height: 420px;
          }
        }
        .chatbot-header {
          background: var(--navy-900);
          padding: 14px 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .chatbot-header-info { display: flex; align-items: center; gap: 10px; }
        .chatbot-avatar {
          width: 38px; height: 38px;
          background: var(--gold-500);
          color: var(--navy-900);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
        }
        .chatbot-title { color: var(--white); font-weight: 700; font-size: 0.9rem; }
        .chatbot-status { color: var(--green-500); font-size: 0.7rem; }
        .chatbot-close { color: var(--white); background: none; border: none; cursor: pointer; }
        .chatbot-messages {
          flex: 1;
          overflow-y: auto;
          padding: 16px;
          background: var(--gray-50);
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .chat-msg { display: flex; }
        .chat-msg.bot { justify-content: flex-start; }
        .chat-msg.user { justify-content: flex-end; }
        .chat-bubble {
          max-width: 80%;
          padding: 10px 14px;
          border-radius: 14px;
          font-size: 0.85rem;
          line-height: 1.5;
          white-space: pre-wrap;
          word-break: break-word;
        }
        .chat-msg.bot .chat-bubble {
          background: var(--white);
          color: var(--gray-800);
          border-bottom-left-radius: 4px;
          box-shadow: var(--shadow-sm);
        }
        .chat-msg.user .chat-bubble {
          background: var(--navy-800);
          color: var(--white);
          border-bottom-right-radius: 4px;
        }
        .chatbot-quick {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          padding: 10px 14px;
          background: var(--white);
          border-top: 1px solid var(--gray-100);
        }
        .quick-btn {
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 7px 12px;
          background: var(--gray-100);
          border-radius: 16px;
          font-size: 0.78rem;
          font-weight: 600;
          color: var(--navy-800);
          border: 1px solid var(--gray-200);
          cursor: pointer;
          transition: all 0.2s;
        }
        .quick-btn:hover { background: var(--gold-500); color: var(--navy-900); border-color: var(--gold-500); }
        .chatbot-input {
          display: flex;
          padding: 12px;
          background: var(--white);
          border-top: 1px solid var(--gray-100);
          gap: 8px;
        }
        .chatbot-input input {
          flex: 1;
          padding: 10px 14px;
          border: 1px solid var(--gray-200);
          border-radius: 20px;
          font-size: 0.85rem;
          outline: none;
        }
        .chatbot-input input:focus { border-color: var(--gold-500); }
        .chatbot-send {
          width: 38px; height: 38px;
          border-radius: 50%;
          background: var(--navy-800);
          color: var(--gold-500);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          border: none;
          flex-shrink: 0;
        }
        .chatbot-send:disabled { opacity: 0.4; cursor: not-allowed; }
      `}</style>
    </>
  )
}
