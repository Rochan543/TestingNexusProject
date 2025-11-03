'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Briefcase, 
  Code, 
  Bot, 
  GraduationCap, 
  BookOpen, 
  HelpCircle,
  ArrowRight,
  Star,
  Users,
  TrendingUp
} from 'lucide-react';
import ThreeDBackground from '@/components/3d-background';
import Footer from '@/components/footer';
import Link from 'next/link';

export default function Home() {
  const [services, setServices] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [servicesRes, jobsRes] = await Promise.all([
        fetch('/api/services'),
        fetch('/api/jobs')
      ]);

      const servicesData = await servicesRes.json();
      const jobsData = await jobsRes.json();

      setServices(servicesData);
      setJobs(jobsData.slice(0, 3)); // Show only 3 latest jobs
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const serviceIcons = {
    'Portfolio Making': Briefcase,
    'Website Making': Code,
    'AI Agents Making': Bot,
    'Support for Projects': HelpCircle,
    'Projects Help': BookOpen,
    'Exam Support': GraduationCap,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-orange-50 to-white text-gray-900">
      <ThreeDBackground />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-orange-200 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            {/* <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg"></div> */}
              <img 
                src="/RKTECHGROUPLOGO2.jpg" 
                alt="RKTECHGROUP Logo" 
                className="w-10 h-10 rounded-lg object-contain shadow-sm"
                 />
            <span className="text-xl font-bold text-gray-900">RKTECHGROUP</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <Link href="#home" className="hover:text-orange-600 transition-colors text-gray-700">Home</Link>
            <Link href="/services" className="hover:text-orange-600 transition-colors text-gray-700">Services</Link>
            <Link href="/jobs" className="hover:text-orange-600 transition-colors text-gray-700">Jobs</Link>
            <Link href="/contact" className="hover:text-orange-600 transition-colors text-gray-700">Contact</Link>
          </div>
          <Button variant="outline" className="border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white">
            Get Started
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-4 bg-orange-100 text-orange-800 border-orange-300">
              🚀 Transform Your Career with AI-Powered Solutions
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-600 via-orange-500 to-orange-600 bg-clip-text text-transparent">
              Your Gateway to
              <br />
              Digital Excellence
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 leading-relaxed">
              Empowering students and professionals with cutting-edge AI services, 
              career guidance, and project support to accelerate your success in the digital world.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/services">
              <Button size="lg" className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white px-8 py-6 text-lg">
                Explore Our Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              </Link>
              <Link href="/jobs">
              <Button size="lg" variant="outline" className="border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white px-8 py-6 text-lg">
                View Job Opportunities
              </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-3 gap-8 mt-16"
          >
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">500+</div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-500">1000+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">50+</div>
              <div className="text-gray-600">Expert Mentors</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Client Logos Scrolling Section */}
      <section className="py-8 bg-gradient-to-r from-white via-orange-50 to-amber-50 border-y border-amber-100">
        <div className="relative overflow-hidden">
          <div className="flex justify-center items-center animate-scroll-center space-x-12">
            {/* External Logo Links */}
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" className="h-12 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" alt="Netflix" className="h-12 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300" />
            <img src="https://cdn.worldvectorlogo.com/logos/flipkart.svg" alt="Flipkart" className="h-12 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300" />
            <img src="https://cdn.worldvectorlogo.com/logos/cisco-2.svg" alt="Youth Employment" className="h-12 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft" className="h-12 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-12 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300" />
            {/* Duplicate logos for seamless loop */}
            <img src="https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" alt="Amazon" className="h-12 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" alt="Netflix" className="h-12 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300" />
            <img src="https://cdn.worldvectorlogo.com/logos/flipkart.svg" alt="Flipkart" className="h-12 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300" />
            <img src="https://cdn.worldvectorlogo.com/logos/cisco-2.svg" alt="Youth Employment" className="h-12 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" alt="Microsoft" className="h-12 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" alt="Google" className="h-12 w-auto object-contain opacity-80 hover:opacity-100 transition-all duration-300" />
          </div>
        </div>
      </section>


      {/* Services CTA Section */}
      <section id="services" className="py-20 px-4">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Card className="bg-white/80 backdrop-blur-md border-orange-200 shadow-lg max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">
                  Our Premium Services
                </CardTitle>
                <CardDescription className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Comprehensive solutions tailored to accelerate your career and project success
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/services">
                  <Button size="lg" className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white px-8 py-6 text-lg">
                    Explore All Services <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Latest Jobs Preview */}
      <section className="py-20 px-4 bg-orange-50/50">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">
              Latest Job Opportunities
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover exciting career opportunities from top companies
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {loading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} className="bg-white/80 backdrop-blur-md border-orange-200 shadow-lg">
                  <CardHeader>
                    <div className="h-6 bg-gray-200 rounded animate-pulse mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
                  </CardHeader>
                </Card>
              ))
            ) : jobs.length > 0 ? (
              jobs.map((job: any, index) => (
                <motion.div
                  key={job.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="bg-white/80 backdrop-blur-md border-orange-200 shadow-lg hover:bg-white/90 transition-all duration-300">
                    <CardHeader>
                      <CardTitle className="text-xl text-gray-900">{job.title}</CardTitle>
                      <CardDescription className="text-gray-600">
                        {job.company} • {job.location}
                      </CardDescription>
                      {job.salary && (
                        <Badge className="bg-orange-100 text-orange-800 border-orange-300">
                          {job.salary}
                        </Badge>
                      )}
                    </CardHeader>
                    <CardContent>
                      <Button 
                        className="w-full bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white"
                        onClick={() => window.open(job.applyUrl, '_blank')}
                      >
                        Apply Now
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center text-gray-600">
                No job opportunities available at the moment.
              </div>
            )}
          </div>

          <div className="text-center">
            <Link href="/jobs">
              <Button size="lg" variant="outline" className="border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white px-8 py-6">
                View All Jobs <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
      >
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.149-.67.149-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.123-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
        </svg>
      </a>
      
      <Footer />
    </div>
  );
}