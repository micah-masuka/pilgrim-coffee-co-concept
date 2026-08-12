import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed w-full bg-white/90 backdrop-blur-sm z-50">
      <div className="container-custom py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="relative w-48 h-12">
            <Image
              src="/pilgrim-coffee-co-logo.avif"
              alt="Pilgrim Coffee Co. Logo"
              fill
              className="object-contain"
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/about" className="font-display hover:text-pilgrim-green transition-colors">
              About
            </Link>
            <Link href="/coffee" className="font-display hover:text-pilgrim-green transition-colors">
              Our Coffee
            </Link>
            <Link href="/visit" className="font-display hover:text-pilgrim-green transition-colors">
              Visit Us
            </Link>
            <Link href="/contact" className="font-display hover:text-pilgrim-green transition-colors">
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`block w-full h-0.5 bg-black transition-transform ${isOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-full h-0.5 bg-black transition-opacity ${isOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-full h-0.5 bg-black transition-transform ${isOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={false}
          animate={{ height: isOpen ? 'auto' : 0 }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-4 flex flex-col gap-4">
            <Link href="/about" className="font-display hover:text-pilgrim-green transition-colors">
              About
            </Link>
            <Link href="/coffee" className="font-display hover:text-pilgrim-green transition-colors">
              Our Coffee
            </Link>
            <Link href="/visit" className="font-display hover:text-pilgrim-green transition-colors">
              Visit Us
            </Link>
            <Link href="/contact" className="font-display hover:text-pilgrim-green transition-colors">
              Contact
            </Link>
          </div>
        </motion.div>
      </div>
    </nav>
  )
} 