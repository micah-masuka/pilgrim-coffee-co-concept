import Image from 'next/image'
import { motion } from 'framer-motion'
import { FaInstagram } from 'react-icons/fa'

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-bg.jpg"
            alt="Coffee beans and brewing equipment"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black bg-opacity-40" />
        </div>
        
        <div className="relative z-10 text-center text-white container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Exceptional Zimbabwean Coffee at Origin
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
              A modern coffee roastery and bar in Bulawayo, celebrating local coffee culture and community.
            </p>
            <button className="btn-primary">
              Visit Us
            </button>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="section-padding bg-pilgrim-offwhite">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
                Our Story
              </h2>
              <p className="text-lg mb-6">
                Pilgrim Coffee Co. is more than just a coffee roastery - we're a community-driven space that celebrates Zimbabwe's rich coffee heritage. Our journey began with a simple mission: to bring exceptional local coffee to our community while supporting ethical sourcing and sustainable practices.
              </p>
              <button className="btn-primary">
                Learn More
              </button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-96"
            >
              <Image
                src="/images/about.jpg"
                alt="Coffee roasting process"
                fill
                className="object-cover rounded-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Instagram Preview */}
      <section className="section-padding bg-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
            Follow Our Journey
          </h2>
          <p className="text-lg mb-8">
            Stay updated with our latest brews, events, and community moments.
          </p>
          <a
            href="https://instagram.com/_pilgrimcoffeeco"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-pilgrim-green hover:text-pilgrim-green/80 transition-colors"
          >
            <FaInstagram className="text-2xl" />
            <span className="font-display font-bold">@_pilgrimcoffeeco</span>
          </a>
        </div>
      </section>
    </main>
  )
} 