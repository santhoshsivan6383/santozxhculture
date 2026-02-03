import { motion } from 'framer-motion';
import { Camera, Edit3, TrendingUp, Award, Users, Briefcase } from 'lucide-react';

const skills = [
  { name: 'Video Editing', level: 95, icon: Edit3 },
  { name: 'Color Grading', level: 90, icon: Camera },
  { name: 'Motion Graphics', level: 85, icon: TrendingUp },
  { name: 'Content Strategy', level: 88, icon: Briefcase },
];

const achievements = [
  { icon: Award, value: '100+', label: 'Projects Completed' },
  { icon: Users, value: '50+', label: 'Happy Clients' },
  { icon: TrendingUp, value: '1M+', label: 'Total Views' },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-pink-600/10 blur-[150px] -translate-y-1/2" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 rounded-full glass text-purple-400 text-sm font-medium mb-4">
              About Me
            </span>
            <h2 className="font-orbitron text-4xl sm:text-5xl font-bold mb-6">
              Creating <span className="gradient-text">Visual Magic</span>
            </h2>
            <div className="space-y-4 text-gray-300 leading-relaxed">
              <p>
                Hey! I'm <span className="text-purple-400 font-semibold">SANTOZXH</span>, 
                a passionate content creator and video editor based in India. With over 3 years 
                of experience in the digital content space, I've helped numerous brands and 
                individuals tell their stories through captivating visuals.
              </p>
              <p>
                My journey started with a simple smartphone and a dream. Today, I create 
                high-quality content that resonates with audiences and drives engagement. 
                From trending Instagram Reels to professional brand promotions, I bring 
                creativity and technical expertise to every project.
              </p>
              <p>
                What sets me apart? I don't just edit videos – I craft experiences. Every 
                frame is carefully considered, every transition is purposeful, and every 
                piece of content is designed to make an impact.
              </p>
            </div>

            {/* Achievements */}
            <div className="grid grid-cols-3 gap-4 mt-8">
              {achievements.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center p-4 rounded-xl glass"
                >
                  <item.icon className="w-6 h-6 text-purple-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold gradient-text">{item.value}</div>
                  <div className="text-gray-500 text-xs">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Skills */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold mb-8">My Expertise</h3>
            <div className="space-y-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-purple-600/20 flex items-center justify-center">
                        <skill.icon className="w-5 h-5 text-purple-400" />
                      </div>
                      <span className="font-semibold">{skill.name}</span>
                    </div>
                    <span className="text-purple-400 font-bold">{skill.level}%</span>
                  </div>
                  <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-purple-600 to-pink-600"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Tools */}
            <div className="mt-10">
              <h4 className="text-lg font-semibold mb-4">Tools I Use</h4>
              <div className="flex flex-wrap gap-3">
                {[
                  'Adobe Premiere Pro',
                  'After Effects',
                  'DaVinci Resolve',
                  'CapCut',
                  'Canva',
                  'Photoshop',
                ].map((tool, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="px-4 py-2 rounded-full glass text-sm text-gray-300 hover:text-white hover:border-purple-500/50 transition-all cursor-default"
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
