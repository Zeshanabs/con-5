import { Icon } from './Icons'
import { waLink } from '../lib/whatsapp'

// Floating WhatsApp button: bronze outline, turns WhatsApp-green on hover/focus.
export default function WhatsAppFloat() {
  return (
    <a
      href={waLink("Hello Kharal's Ventures, I'd like to know more.")}
      target="_blank" rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-[60] grid h-14 w-14 place-items-center rounded-full border border-bronze bg-ink/60 text-bronze backdrop-blur transition-colors duration-300 hover:border-[#25D366] hover:bg-[#25D366] hover:text-white focus-visible:border-[#25D366] md:bottom-8 md:right-8"
    >
      <Icon.whatsapp width={24} height={24} />
    </a>
  )
}
