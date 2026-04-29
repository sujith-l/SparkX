import { motion } from 'framer-motion';
import { Check, Star } from 'lucide-react';
import Card from './Card';
import Button from './Button';

const Pricing = () => {
  const plans = [
    {
      name: 'Starter',
      price: '₹2999',
      period: 'per project',
      description: 'Perfect for small businesses and startups looking to establish their digital presence.',
      features: [
        'Custom Website Design',
        'Mobile Responsive',
        'Basic SEO Setup',
        'Contact Form Integration',
        '3 Months Support',
        'Performance Optimization',
      ],
      popular: false,
      color: 'from-gray-600 to-gray-800',
    },
    {
      name: 'Premium',
      price: '₹5999',
      period: 'per project',
      description: 'Comprehensive solution for businesses ready to scale and dominate their market.',
      features: [
        'Everything in Starter',
        'Advanced Web Application',
        'E-commerce Integration',
        'Advanced SEO & Analytics',
        'Content Management System',
        '12 Months Support',
        'Priority Maintenance',
        'Custom Branding Package',
      ],
      popular: true,
      color: 'from-purple-600 to-blue-600',
    },
  ];

  return (
    <section id="pricing" className="py-20 px-4 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Simple <span className="gradient-text">Pricing</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect plan for your business. No hidden fees, no surprises.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              delay={index * 0.1}
              className={`relative ${plan.popular ? 'ring-2 ring-purple-600 scale-105' : ''}`}
            >
              {plan.popular && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                >
                  <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Star size={14} fill="currentColor" />
                    Most Popular
                  </div>
                </motion.div>
              )}

              <div className="p-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <div className="mb-4">
                    <span className={`text-4xl font-bold bg-gradient-to-r ${plan.color} bg-clip-text text-transparent`}>
                      {plan.price}
                    </span>
                    <span className="text-gray-600 ml-2">{plan.period}</span>
                  </div>
                  <p className="text-gray-600 mb-6">
                    {plan.description}
                  </p>
                </motion.div>

                <div className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <motion.div
                      key={featureIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + featureIndex * 0.05 + index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-start gap-3"
                    >
                      <Check
                        size={20}
                        className="text-green-500 mt-0.5 flex-shrink-0"
                      />
                      <span className="text-gray-700">{feature}</span>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Button
                    variant={plan.popular ? 'primary' : 'outline'}
                    size="lg"
                    className="w-full"
                    href="#contact"
                  >
                    Get Started
                  </Button>
                </motion.div>
              </div>
            </Card>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-4">
            Need a custom solution? We've got you covered.
          </p>
          <Button variant="ghost" size="lg">
            Contact Us for Enterprise Pricing
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default Pricing;
