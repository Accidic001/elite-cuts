
'use client'
import { motion } from 'framer-motion'
import { Scissors, ArrowLeft, Home } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import Image from 'next/image'

export default function Gallery() {
  const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=600&auto=format&fit=crop&q=80',
    title: 'Precision Haircut',
    category: 'Haircuts'
  },
   {
    id: 2,
    src: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=800&auto=format&fit=crop&q=80',
    title: 'Beard Styling',
    category: 'Beard Care'
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&auto=format&fit=crop&q=80',
    title: 'Classic Shave',
    category: 'Shaving'
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1532710093739-9470acff878f?w=600&auto=format&fit=crop&q=80',
    title: 'Full Service',
    category: 'Complete Grooming'
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80',
    title: 'Modern Fade',
    category: 'Haircuts'
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=600&auto=format&fit=crop&q=80',
    title: 'Beard Trim',
    category: 'Beard Care'
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1567894340315-735d7c361db0?w=600&auto=format&fit=crop&q=80',
    title: 'Professional Style',
    category: 'Haircuts'
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1605497788044-5a32c7078486?w=600&auto=format&fit=crop&q=80',
    title: 'Detail Work',
    category: 'Beard Care'
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&auto=format&fit=crop&q=80',
    title: 'Traditional Cut',
    category: 'Haircuts'
  }
]

  const categories = ['All', 'Haircuts', 'Beard Care', 'Shaving', 'Complete Grooming']
  const [selectedCategory, setSelectedCategory] = useState('All')

  const filteredImages = selectedCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  }



  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-black text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center space-x-2 hover:text-amber-500 transition-colors">
              <ArrowLeft size={20} />
              <span><Home/></span>
            </Link>
            
            <div className="flex items-center space-x-2">
              <Scissors className="text-amber-500" size={32} />
              <span className="text-xl font-bold">EliteCuts Gallery</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Our <span className="text-amber-500">Work</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto"
          >
            Explore our portfolio of premium grooming services and transformations
          </motion.p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-amber-500 text-black'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
     <section className="py-16">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      {filteredImages.map((image) => (
        <motion.div
          key={image.id}
          variants={itemVariants}
          whileHover={{ scale: 1.03 }}
          className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer"
        >
          <Image
            src={image.src}
            alt={image.title}
              width={600}
              height={400}
            className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
          />
          
          {/* Overlay - Fixed for mobile & desktop */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 group-active:opacity-100 transition duration-300 flex items-end">
            <div className="p-6 text-white transform translate-y-4 group-hover:translate-y-0 group-active:translate-y-0 transition duration-300">
              <h3 className="text-xl font-bold mb-2">{image.title}</h3>
              <span className="inline-block bg-amber-500 text-black px-3 py-1 rounded-full text-sm font-semibold">
                {image.category}
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>

    {/* Empty State */}
    {filteredImages.length === 0 && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-16"
      >
        <p className="text-xl text-gray-600">No images found in this category.</p>
      </motion.div>
    )}
  </div>
</section>

      {/* CTA Section */}
      <section className="py-20 bg-black text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-6"
          >
            Ready for Your Transformation?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-xl text-gray-300 mb-8"
          >
            Book your appointment today and experience the EliteCuts difference
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Link 
              href="/#contact"
              className="bg-amber-500 hover:bg-amber-600 text-black font-bold px-8 py-4 rounded-lg text-lg inline-flex items-center space-x-2 transition duration-300"
            >
              <span>Book Now</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Scissors className="text-amber-500" size={24} />
            <span className="text-xl font-bold">EliteCuts</span>
          </div>
          <p className="text-gray-400">
            &copy; 2024 EliteCuts Barber Shop. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}