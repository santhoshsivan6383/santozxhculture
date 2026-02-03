import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Heart, Eye, ExternalLink, Filter } from 'lucide-react';

interface Video {
  id: number;
  title: string;
  category: string;
  views: string;
  likes: string;
  thumbnail: string;
  duration: string;
  featured?: boolean;
}

const videos: Video[] = [
  {
    id: 1,
    title: 'Epic Cinematic Reel',
    category: 'Reels',
    views: '12.5K',
    likes: '2.3K',
    thumbnail: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=600&h=400&fit=crop',
    duration: '0:30',
    featured: true,
  },
  {
    id: 2,
    title: 'Travel Vlog - Goa Edition',
    category: 'Vlog',
    views: '8.2K',
    likes: '1.5K',
    thumbnail: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=600&h=400&fit=crop',
    duration: '2:45',
  },
  {
    id: 3,
    title: 'Product Showcase - Tech Review',
    category: 'Promotional',
    views: '15.8K',
    likes: '3.1K',
    thumbnail: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop',
    duration: '1:20',
    featured: true,
  },
  {
    id: 4,
    title: 'Dance Cover - Trending',
    category: 'Reels',
    views: '25.3K',
    likes: '4.7K',
    thumbnail: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=600&h=400&fit=crop',
    duration: '0:15',
  },
  {
    id: 5,
    title: 'Food Review - Street Food',
    category: 'Vlog',
    views: '6.7K',
    likes: '980',
    thumbnail: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&h=400&fit=crop',
    duration: '3:10',
  },
  {
    id: 6,
    title: 'Brand Collaboration - Fashion',
    category: 'Promotional',
    views: '18.9K',
    likes: '2.8K',
    thumbnail: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=400&fit=crop',
    duration: '0:45',
    featured: true,
  },
];

const categories = ['All', 'Reels', 'Vlog', 'Promotional'];

export default function Videos() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredVideo, setHoveredVideo] = useState<number | null>(null);

  const filteredVideos = activeCategory === 'All'
    ? videos
    : videos.filter((v) => v.category === activeCategory);

  const featuredVideos = videos.filter((v) => v.featured);

  return (
    <section id="videos" className="section-padding relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full glass text-purple-400 text-sm font-medium mb-4">
            Portfolio
          </span>
          <h2 className="font-orbitron text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            My <span className="gradient-text">Creations</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore my latest video content across different categories. From trending reels
            to professional brand collaborations.
          </p>
        </motion.div>

        {/* Featured Videos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
            Featured Work
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredVideos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="video-card group cursor-pointer card-hover"
                onMouseEnter={() => setHoveredVideo(video.id)}
                onMouseLeave={() => setHoveredVideo(null)}
              >
                <div className="relative aspect-video overflow-hidden rounded-xl">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  {/* Play Button */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredVideo === video.id ? 1 : 0 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-purple-600/90 flex items-center justify-center backdrop-blur-sm">
                      <Play className="w-8 h-8 text-white ml-1" fill="white" />
                    </div>
                  </motion.div>

                  {/* Duration */}
                  <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-black/70 text-xs font-medium">
                    {video.duration}
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full glass text-xs font-medium text-purple-300">
                    {video.category}
                  </div>
                </div>

                <div className="p-4">
                  <h4 className="font-semibold text-lg mb-2 group-hover:text-purple-400 transition-colors">
                    {video.title}
                  </h4>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {video.views}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      {video.likes}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Filter & All Videos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            <h3 className="text-2xl font-bold flex items-center gap-2">
              <Filter className="w-5 h-5 text-purple-500" />
              All Videos
            </h3>
            <div className="flex gap-2 flex-wrap justify-center">
              {categories.map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === category
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white'
                      : 'glass text-gray-400 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                layout
                className="video-card group cursor-pointer"
                onMouseEnter={() => setHoveredVideo(video.id)}
                onMouseLeave={() => setHoveredVideo(null)}
              >
                <div className="relative aspect-video overflow-hidden rounded-xl">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredVideo === video.id ? 1 : 0 }}
                  >
                    <div className="w-12 h-12 rounded-full bg-purple-600/90 flex items-center justify-center backdrop-blur-sm">
                      <Play className="w-6 h-6 text-white ml-0.5" fill="white" />
                    </div>
                  </motion.div>

                  <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-black/70 text-xs font-medium">
                    {video.duration}
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold group-hover:text-purple-400 transition-colors">
                      {video.title}
                    </h4>
                    <ExternalLink className="w-4 h-4 text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-400 mt-2">
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {video.views}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      {video.likes}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://instagram.com/santozxh"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full glass border border-purple-500/30 text-white font-semibold hover:bg-purple-500/20 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <ExternalLink className="w-5 h-5" />
            View More on Instagram
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
