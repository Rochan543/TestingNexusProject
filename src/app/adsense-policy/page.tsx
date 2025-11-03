'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, CheckCircle, AlertTriangle, Eye, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Footer from '@/components/footer'; // ✅ Footer imported

export default function AdSensePolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-orange-50 to-amber-50 text-slate-800 flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/50 backdrop-blur-md z-50 border-b border-amber-200">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          {/* <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 rounded-lg"></div>
            <span className="text-xl font-bold tracking-wide text-slate-800">RKTECHGROUP</span>
          </div> */}
          <div className="flex items-center space-x-2">
            {/* <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg"></div> */}
              <img 
                src="/RKTECHGROUPLOGO2.jpg" 
                alt="RKTECHGROUP Logo" 
                className="w-10 h-10 rounded-lg object-contain shadow-sm"
                 />
            <span className="text-xl font-bold text-gray-900">RKTECHGROUP</span>
          </div>
          <Link href="/">
            <Button
              variant="outline"
              className="border-amber-300 text-amber-400 hover:bg-gradient-to-r hover:from-orange-700 hover:to-orange-600 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <section className="pt-32 pb-20 px-4 flex-grow">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 rounded-lg flex items-center justify-center mx-auto mb-6 shadow-lg shadow-orange-300/40">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 bg-clip-text text-transparent">
              Google AdSense Policy Compliance
            </h1>
            <p className="text-lg text-slate-600">
              Our commitment to maintaining a safe, trustworthy, and AdSense-compliant platform.
            </p>
            <p className="text-sm text-slate-500 mt-2">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </motion.div>

          <div className="space-y-8">
            <PolicyCard
              delay={0.1}
              icon={<CheckCircle className="h-5 w-5 text-amber-400" />}
              title="Content Policy Compliance"
              items={[
                "No adult or sexually explicit content",
                "No violent or graphic content",
                "No hate speech or discriminatory content",
                "No copyrighted material without permission",
                "No misleading or deceptive content",
                "No illegal activities or harmful content",
              ]}
            />

            <PolicyCard
              delay={0.2}
              icon={<Eye className="h-5 w-5 text-amber-400" />}
              title="Website Quality Standards"
              items={[
                "Original, unique, and valuable content",
                "Regular updates and fresh content",
                "User-friendly navigation and design",
                "Mobile-responsive layout",
                "Fast loading times and optimal performance",
                "Clear and transparent information",
              ]}
            />

            <PolicyCard
              delay={0.3}
              icon={<CheckCircle className="h-5 w-5 text-amber-400" />}
              title="Traffic Sources & User Engagement"
              items={[
                "No artificial traffic generation",
                "No click-bait or misleading headlines",
                "No paid traffic that violates AdSense policies",
                "Genuine user interactions and engagement",
                "Organic growth through valuable content",
                "Transparent marketing practices",
              ]}
            />

            <PolicyCard
              delay={0.4}
              icon={<Eye className="h-5 w-5 text-amber-400" />}
              title="Ad Placement & User Experience"
              items={[
                "Non-intrusive ad placements",
                "Clear distinction between content and ads",
                "No excessive ad density",
                "Mobile-friendly ad implementation",
                "Respect for user browsing experience",
                "Compliance with ad placement policies",
              ]}
            />

            <PolicyCard
              delay={0.5}
              icon={<AlertTriangle className="h-5 w-5 text-amber-400" />}
              title="Strictly Prohibited Content"
              items={[
                "Alcohol, tobacco, or drug-related content",
                "Weapons, firearms, or ammunition",
                "Gambling or betting activities",
                "Pharmaceuticals and unregulated supplements",
                "Counterfeit goods or replicas",
                "Hacking or illegal software",
                "Political or religious extremist content",
              ]}
            />

            <PolicyCard
              delay={0.6}
              icon={<Shield className="h-5 w-5 text-amber-400" />}
              title="Privacy & Data Protection"
              items={[
                "GDPR and CCPA compliance",
                "Transparent data collection practices",
                "User consent for data processing",
                "Secure data storage and transmission",
                "Regular privacy policy updates",
                "User rights for data access and deletion",
              ]}
            />

            <PolicyCard
              delay={0.7}
              icon={<CheckCircle className="h-5 w-5 text-amber-400" />}
              title="Monitoring & Compliance"
              items={[
                "Regular content reviews and audits",
                "Automated compliance monitoring systems",
                "Staff training on AdSense policies",
                "Quick response to policy violations",
                "Continuous improvement of compliance processes",
                "Documentation of compliance efforts",
              ]}
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <Card className="bg-amber-50 border border-amber-200 text-slate-800">
                <CardHeader>
                  <CardTitle className="text-slate-800">Compliance Contact</CardTitle>
                </CardHeader>
                <CardContent className="text-slate-600 space-y-4">
                  <p>
                    If you have concerns about our AdSense compliance or need to report policy violations:
                  </p>
                  <div className="space-y-2">
                    <p><strong>Email:</strong> Repatikosamrk@gmail.com</p>
                    <p><strong>Phone:</strong> +91 9390207696</p>
                    <p><strong>Response Time:</strong> Within 24-48 hours</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ✅ Footer */}
      <Footer />
    </div>
  );
}

/* ✅ Reusable Card Component */
function PolicyCard({ delay, icon, title, items }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
    >
      <Card className="bg-amber-50 border border-amber-200 hover:bg-amber-100/70 transition-colors">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-slate-800">
            {icon}
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="text-slate-600 space-y-4">
          <ul className="list-disc list-inside space-y-1 text-slate-600">
            {items.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  );
}
