'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, CheckCircle, AlertCircle, Users, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import Footer from '@/components/footer'; // ✅ Footer imported

export default function TermsConditions() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-orange-50 to-amber-50 text-slate-800">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/50 backdrop-blur-md z-50 border-b border-amber-200">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          {/* <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 rounded-lg"></div>
            <span className="text-xl font-bold text-slate-800">RKTECHGROUP</span>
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
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 rounded-lg flex items-center justify-center mx-auto mb-6 shadow-md">
              <FileText className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 bg-clip-text text-transparent">
              Terms & Conditions
            </h1>
            <p className="text-xl text-slate-600">
              Please read these terms carefully before using our services.
            </p>
            <p className="text-slate-500 mt-2">Last updated: {new Date().toLocaleDateString()}</p>
          </motion.div>

          <div className="space-y-8">
            {[
              {
                title: 'Acceptance of Terms',
                icon: <CheckCircle className="h-5 w-5 text-amber-400" />,
                content: (
                  <p>
                    By accessing and using RKTECHGROUP's website and services, you accept and agree to be bound
                    by the terms and provisions of this agreement. If you do not agree to abide by the above,
                    please do not use this service.
                  </p>
                ),
              },
              {
                title: 'Services Description',
                icon: <Users className="h-5 w-5 text-amber-400" />,
                content: (
                  <>
                    <p>RKTECHGROUP provides the following services:</p>
                    <ul className="list-disc list-inside space-y-1 text-slate-600">
                      <li>Portfolio Making - Professional portfolio creation</li>
                      <li>Website Making - Custom website development</li>
                      <li>AI Agents Making - AI chatbot development</li>
                      <li>Project Support - Technical assistance for projects</li>
                      <li>Exam Support - Educational guidance and materials</li>
                      <li>Job Listings - Career opportunity connections</li>
                    </ul>
                  </>
                ),
              },
              {
                title: 'User Responsibilities',
                icon: <Users className="h-5 w-5 text-amber-400" />,
                content: (
                  <>
                    <p>As a user of our platform, you agree to:</p>
                    <ul className="list-disc list-inside space-y-1 text-slate-600">
                      <li>Provide accurate and truthful information</li>
                      <li>Use the platform for legitimate purposes only</li>
                      <li>Respect intellectual property rights</li>
                      <li>Not engage in fraudulent or misleading activities</li>
                      <li>Maintain confidentiality of your account credentials</li>
                      <li>Comply with all applicable laws and regulations</li>
                    </ul>
                  </>
                ),
              },
              {
                title: 'Payment Terms',
                icon: <CheckCircle className="h-5 w-5 text-amber-400" />,
                content: (
                  <>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800 mb-2">Service Payments</h3>
                      <ul className="list-disc list-inside space-y-1 text-slate-600">
                        <li>Payment must be made before service commencement</li>
                        <li>All prices are quoted in Indian Rupees (INR)</li>
                        <li>Payment methods include bank transfer, UPI, and digital wallets</li>
                        <li>Refunds are subject to our refund policy</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-slate-800 mb-2">Refund Policy</h3>
                      <ul className="list-disc list-inside space-y-1 text-slate-600">
                        <li>Refunds are processed within 7–10 business days</li>
                        <li>Service cancellation must be requested within 24 hours</li>
                        <li>Partial refunds may apply for completed work</li>
                      </ul>
                    </div>
                  </>
                ),
              },
              {
                title: 'Intellectual Property',
                icon: <FileText className="h-5 w-5 text-amber-400" />,
                content: (
                  <>
                    <p>
                      All content, trademarks, and intellectual property on this platform belong to RKTECHGROUP
                      or are used with permission. You may not:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-slate-600">
                      <li>Copy, modify, or distribute our content without permission</li>
                      <li>Use our trademarks without authorization</li>
                      <li>Reverse engineer our software or systems</li>
                      <li>Claim ownership of work created by our team</li>
                    </ul>
                  </>
                ),
              },
              {
                title: 'Limitation of Liability',
                icon: <AlertCircle className="h-5 w-5 text-amber-400" />,
                content: (
                  <>
                    <p>
                      RKTECHGROUP shall not be liable for any direct, indirect, incidental, or consequential
                      damages arising from your use of our services, including but not limited to:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-slate-600">
                      <li>Loss of data or information</li>
                      <li>Business interruption</li>
                      <li>Financial losses</li>
                      <li>Third-party service disruptions</li>
                    </ul>
                  </>
                ),
              },
            ].map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="bg-white border border-amber-200 shadow-sm">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-slate-800">
                      {section.icon}
                      {section.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-slate-600 space-y-4">{section.content}</CardContent>
                </Card>
              </motion.div>
            ))}

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <Card className="bg-white border border-amber-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-slate-800">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="text-slate-600 space-y-4">
                  <p>For questions about these Terms & Conditions, please contact us:</p>
                  <div className="space-y-2">
                    <p>
                      <strong>Email:</strong> legal@rktechgroup.com
                    </p>
                    <p>
                      <strong>Phone:</strong> +91 98765 43210
                    </p>
                    <p>
                      <strong>Address:</strong> Bangalore, India
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
