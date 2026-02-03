import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Video, 
  Palette, 
  Megaphone, 
  TrendingUp, 
  Check, 
  ArrowRight,
  Star,
  Clock,
  MessageCircle
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

interface Service {
  id: number;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  features: string[];
  price: string;
  popular?: boolean;
}

const services: Service[] = [
  {
    id: 1,
    icon: Video,
    title: 'Reel Editing',
    description: 'Professional Instagram Reels editing with trending transitions and effects',
    features: [
      'Trending transitions',
      'Color grading',
      'Sound sync',
      'Caption styling',
      '2 revisions included',
    ],
    price: '₹1,500',
  },
  {
    id: 2,
    icon: Palette,
    title: 'Video Production',
    description: 'Complete video production from concept to final delivery',
    features: [
      'Concept development',
      'Script writing',
      'Shooting assistance',
      'Full editing',
      'Unlimited revisions',
    ],
    price: '₹5,000',
    popular: true,
  },
  {
    id: 3,
    icon: Megaphone,
    title: 'Brand Promotion',
    description: 'Promote your brand through engaging video content',
    features: [
      'Product showcase',
      'Brand storytelling',
      'Call-to-action',
      'Analytics report',
      'Cross-platform',
    ],
    price: '₹3,500',
  },
  {
    id: 4,
    icon: TrendingUp,
    title: 'Content Strategy',
    description: 'Strategic content planning to grow your social presence',
    features: [
      'Content calendar',
      'Trend analysis',
      'Hashtag research',
      'Growth tactics',
      'Monthly reports',
    ],
    price: '₹2,500',
  },
];

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'Business Owner',
    content: 'SANTOZXH transformed our brand presence on Instagram. The reels he created got us 10K+ views!',
    rating: 5,
  },
  {
    name: 'Priya Patel',
    role: 'Influencer',
    content: 'Amazing work! The editing quality is top-notch and delivery was super fast.',
    rating: 5,
  },
  {
    name: 'Arun Kumar',
    role: 'Startup Founder',
    content: 'Professional, creative, and always delivers on time. Highly recommended!',
    rating: 5,
  },
];

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleServiceClick = (service: Service) => {
    setSelectedService(service);
    setIsDialogOpen(true);
  };

  return (
    <section id="services" className="section-padding relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-purple-600/10 blur-[150px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass text-pink-400 text-sm font-medium mb-4">
            Services
          </span>
          <h2 className="font-orbitron text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            Paid <span className="gradient-text">Work</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Professional video creation services tailored to your needs. 
            Let's collaborate and create something amazing together.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative group ${service.popular ? 'lg:-mt-4 lg:mb-4' : ''}`}
            >
              {service.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-xs font-bold z-10">
                  MOST POPULAR
                </div>
              )}
              <div
                className={`h-full p-6 rounded-2xl glass border transition-all duration-300 cursor-pointer ${
                  service.popular
                    ? 'border-purple-500/50 shadow-lg shadow-purple-500/20'
                    : 'border-white/10 hover:border-purple-500/30'
                }`}
                onClick={() => handleServiceClick(service)}
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${
                  service.popular ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-purple-600/20'
                }`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-400 text-sm mb-4">{service.description}</p>

                <div className="mb-4">
                  <span className="text-3xl font-bold gradient-text">{service.price}</span>
                  <span className="text-gray-500 text-sm">/project</span>
                </div>

                <ul className="space-y-2 mb-6">
                  {service.features.slice(0, 3).map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
                      <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <motion.button
                  className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
                    service.popular
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                      : 'glass text-white hover:bg-purple-500/20'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Why Choose Me */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-center mb-12">
            Why <span className="gradient-text">Choose Me?</span>
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Clock, title: 'Fast Delivery', desc: 'Quick turnaround without compromising quality' },
              { icon: Star, title: 'Premium Quality', desc: 'Professional editing with attention to detail' },
              { icon: MessageCircle, title: '24/7 Support', desc: 'Always available for your queries' },
              { icon: Check, title: 'Satisfaction', desc: '100% satisfaction guaranteed' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-6 rounded-xl glass"
              >
                <div className="w-12 h-12 rounded-full bg-purple-600/20 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-purple-400" />
                </div>
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-center mb-12">
            Client <span className="gradient-text">Reviews</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl glass border border-purple-500/20"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center font-bold">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-gray-500 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Service Detail Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-black/95 border-purple-500/30 text-white max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-orbitron text-2xl">
              {selectedService?.title}
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              {selectedService?.description}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4">
            <div className="text-4xl font-bold gradient-text mb-6">
              {selectedService?.price}
              <span className="text-lg text-gray-500">/project</span>
            </div>
            <h4 className="font-semibold mb-3">What's Included:</h4>
            <ul className="space-y-2 mb-6">
              {selectedService?.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2 text-gray-300">
                  <Check className="w-5 h-5 text-green-400" />
                  {feature}
                </li>
              ))}
            </ul>
            <motion.a
              href="#contact"
              onClick={() => setIsDialogOpen(false)}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Book Now
              <ArrowRight className="w-5 h-5" />
            </motion.a>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
