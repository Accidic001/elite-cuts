
'use client'
import { motion } from 'framer-motion'
import { Scissors, MapPin, Phone, Clock, Star, Calendar, Instagram, Facebook } from 'lucide-react'
import Image from 'next/image'

export default function Home() {
  const fadeInUp = {
    initial: { y: 60, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.6 }
  }

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  }

 
const services = [
  { 
    name: 'Classic Haircut', 
    price: '$25', 
    time: '30 min', 
    image: 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?w=500&auto=format&fit=crop&q=80' 
  },
 { 
    name: 'Classic Haircut', 
    price: '$25', 
    time: '30 min', 
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80' 
  },
  { 
    name: 'Beard Trim & Shape', 
    price: '$18', 
    time: '20 min', 
    image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=500&auto=format&fit=crop&q=80' 
  },
  { 
    name: 'Haircut + Beard', 
    price: '$35', 
    time: '45 min', 
    image: 'https://images.unsplash.com/photo-1532710093739-9470acff878f?w=500&auto=format&fit=crop&q=80' 
  }
]

  const testimonials = [
    { 
      name: 'Mike Johnson', 
      text: 'Best fade in town! Always leaves me looking fresh and professional.', 
      rating: 5 
    },
    { 
      name: 'Chris Davis', 
      text: 'Amazing attention to detail. The hot towel treatment is incredible!', 
      rating: 5 
    },
    { 
      name: 'Alex Smith', 
      text: 'Been coming here for over a year. Consistent quality every time.', 
      rating: 4 
    }
  ]

  const handleBooking = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Add your booking logic here
    alert('Booking request received! We will contact you shortly.')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="bg-black text-white sticky top-0 z-50 shadow-lg"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 cursor-pointer"
            >
              <Scissors className="text-amber-500" size={32} />
              <span className="text-xl font-bold">EliteCuts</span>
            </motion.div>
            
           <div className="hidden md:flex space-x-8">
  {['Services', 'Gallery', 'Reviews', 'Contact'].map((item) => (
    <motion.a
      key={item}
      href={item === 'Gallery' ? '/gallery' : `#${item.toLowerCase()}`}
      whileHover={{ scale: 1.1, color: "#f59e0b" }}
      className="hover:text-amber-500 transition-colors duration-300"
    >
      {item}
    </motion.a>
  ))}
</div>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative h-screen bg-black text-white overflow-hidden">
        <motion.img 
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
          alt="Professional barber at work"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Premium <span className="text-amber-500">Barber</span> Experience
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
              Where precision meets style. Book your transformation today.
            </p>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, backgroundColor: "#d97706" }}
              whileTap={{ scale: 0.95 }}
              className="bg-amber-500 text-black font-bold px-8 py-4 rounded-lg text-lg inline-flex items-center space-x-2 cursor-pointer"
            >
              <Calendar size={24} />
              <span>Book Appointment</span>
            </motion.a>
          </motion.div>
        </div>
        
        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end"/>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
            <p className="text-gray-600 text-xl">Professional grooming services tailored for you</p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-gray-50 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="relative overflow-hidden">
               <div className="relative w-full h-48">
  <Image
    src={service.image}
    alt={service.name}
    fill
    className="object-cover rounded-t-xl group-hover:scale-110 transition duration-500"
  />
</div>
                 
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xl font-bold text-gray-800">{service.name}</h3>
                    <span className="text-amber-600 font-bold text-lg">{service.price}</span>
                  </div>
                  <p className="text-gray-600 flex items-center">
                    <Clock size={16} className="mr-2" />
                    {service.time}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="reviews" className="py-20 bg-gray-100">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Client Reviews</h2>
            <p className="text-gray-600 text-xl">What our clients say about us</p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-xl shadow-lg"
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={20} 
                      className={i < testimonial.rating ? "text-amber-500 fill-amber-500" : "text-gray-300"} 
                    />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 text-lg">&quot;{testimonial.text}&quot;</p>
                <p className="font-semibold text-gray-800">- {testimonial.name}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-black text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Visit Our Shop</h2>
            <p className="text-gray-300 text-xl">Get your perfect look today</p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold mb-8">Contact Information</h3>
              <div className="space-y-6">
                <motion.div 
                  whileHover={{ x: 10 }}
                  className="flex items-center text-lg"
                >
                  <MapPin className="text-amber-500 mr-4" size={28} />
                  <span>123 Barber Street, Downtown City</span>
                </motion.div>
                <motion.div 
                  whileHover={{ x: 10 }}
                  className="flex items-center text-lg"
                >
                  <Phone className="text-amber-500 mr-4" size={28} />
                  <span>(555) 123-4567</span>
                </motion.div>
                <motion.div 
                  whileHover={{ x: 10 }}
                  className="flex items-center text-lg"
                >
                  <Clock className="text-amber-500 mr-4" size={28} />
                  <span>Monday - Saturday: 9AM - 8PM</span>
                </motion.div>
              </div>
              
              <div className="mt-12">
                <h4 className="text-2xl font-bold mb-6">Follow Us</h4>
                <div className="flex space-x-6">
                  <motion.a
                    whileHover={{ scale: 1.2, color: "#f59e0b" }}
                    className="cursor-pointer"
                  >
                    <Instagram size={32} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.2, color: "#f59e0b" }}
                    className="cursor-pointer"
                  >
                    <Facebook size={32} />
                  </motion.a>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold mb-8">Book Your Appointment</h3>
              <form onSubmit={handleBooking} className="space-y-6">
                <motion.input 
                  whileFocus={{ scale: 1.02 }}
                  type="text" 
                  placeholder="Your Name" 
                  required
                  className="w-full px-4 py-4 rounded-lg bg-gray-800 border border-gray-700 focus:border-amber-500 focus:outline-none text-white placeholder-gray-400"
                />
                <motion.input 
                  whileFocus={{ scale: 1.02 }}
                  type="tel" 
                  placeholder="Phone Number" 
                  required
                  className="w-full px-4 py-4 rounded-lg bg-gray-800 border border-gray-700 focus:border-amber-500 focus:outline-none text-white placeholder-gray-400"
                />
                <motion.textarea 
                  whileFocus={{ scale: 1.02 }}
                  placeholder="Special Requests (Optional)" 
                  rows={4}
                  className="w-full px-4 py-4 rounded-lg bg-gray-800 border border-gray-700 focus:border-amber-500 focus:outline-none text-white placeholder-gray-400 resize-none"
                />
                <motion.button 
                  whileHover={{ scale: 1.05, backgroundColor: "#d97706" }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  className="bg-amber-500 text-black font-bold px-8 py-4 rounded-lg text-lg w-full transition duration-300"
                >
                  Book Now
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Scissors className="text-amber-500" size={24} />
              <span className="text-xl font-bold">EliteCuts</span>
            </div>
            <p className="text-gray-400">
              &copy; 2024 EliteCuts Barber Shop. All rights reserved.
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}