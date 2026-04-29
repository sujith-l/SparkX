import { motion } from 'framer-motion';
import { Award, Users, Target, Zap } from 'lucide-react';
import Card from './Card';
import Button from './Button';

const About = () => {
  const values = [
    {
      icon: <Target className="w-8 h-8 text-purple-600" />,
      title: 'Mission-Driven',
      description: 'We\'re committed to delivering exceptional digital experiences that drive real business results.',
    },
    {
      icon: <Users className="w-8 h-8 text-blue-600" />,
      title: 'Client-Centric',
      description: 'Your success is our success. We partner closely with clients to understand their unique needs.',
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-600" />,
      title: 'Innovation First',
      description: 'We stay ahead of trends and leverage cutting-edge technologies to create future-proof solutions.',
    },
    {
      icon: <Award className="w-8 h-8 text-green-600" />,
      title: 'Quality Assured',
      description: 'Every project undergoes rigorous testing to ensure flawless performance and user experience.',
    },
  ];

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="gradient-text">SparkX</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet Sujith L, the 19-year-old founder and developer behind SparkX, bringing fresh perspectives and innovative solutions to digital development.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <div className="space-y-6">
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Sujith L - Founder & Developer
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-4">
                At just 19 years old, Sujith L is the passionate founder and lead developer at SparkX. 
                With a natural talent for coding and an eye for design, he brings fresh energy and innovative thinking to every project.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Sujith combines technical expertise with creative problem-solving to deliver exceptional digital solutions. 
                His youthful perspective and dedication to staying current with the latest technologies ensure that SparkX delivers cutting-edge solutions that exceed client expectations.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg" href="#contact">
                Meet Our Team
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <Card key={index} delay={index * 0.1} className="text-center p-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.1 }}
                viewport={{ once: true }}
                className="flex justify-center mb-4"
              >
                {value.icon}
              </motion.div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {value.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {value.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
