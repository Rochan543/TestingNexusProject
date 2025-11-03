'use client';

import Footer from '@/components/footer'; // ✅ Footer imported
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Lock, Eye, Database, UserCheck, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-orange-50 to-amber-50 text-slate-800">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/60 backdrop-blur-md z-50 border-b border-amber-200">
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
            <div className="w-16 h-16 bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 rounded-lg flex items-center justify-center mx-auto mb-6">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 bg-clip-text text-transparent">
              Privacy Policy
            </h1>
            <p className="text-xl text-slate-600">
              Your privacy is our priority. Learn how we collect, use, and protect your information.
            </p>
            <p className="text-slate-600 mt-2">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </motion.div>

          <div className="space-y-8">
            {/* Introduction */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              <Card className="bg-white border border-amber-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-slate-800">
                    <Eye className="h-5 w-5 text-amber-400" />
                    Introduction
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-slate-600 space-y-4">
                  <p>
                    At RKTECHGROUP, we are committed to protecting your privacy and ensuring the security of your personal information.
                    This Privacy Policy outlines how we collect, use, store, and protect your data when you use our website and services.
                  </p>
                  <p>
                    By using our platform, you agree to the collection and use of information in accordance with this policy.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Information We Collect */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <Card className="bg-white border border-amber-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-slate-800">
                    <Database className="h-5 w-5 text-amber-400" />
                    Information We Collect
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-slate-600 space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">Personal Information</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>Name and contact details</li>
                      <li>Email address and phone number</li>
                      <li>Professional information and resume</li>
                      <li>Job application details</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-2">Technical Information</h3>
                    <ul className="list-disc list-inside space-y-1">
                      <li>IP address and browser information</li>
                      <li>Device information and operating system</li>
                      <li>Cookies and usage data</li>
                      <li>Pages visited and time spent</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* How We Use Your Information */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
              <Card className="bg-white border border-amber-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-slate-800">
                    <UserCheck className="h-5 w-5 text-amber-400" />
                    How We Use Your Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-slate-600 space-y-4">
                  <p>We use your information to:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Provide and maintain our services</li>
                    <li>Process job applications and connect you with opportunities</li>
                    <li>Communicate with you about our services</li>
                    <li>Improve our website and user experience</li>
                    <li>Ensure security and prevent fraud</li>
                    <li>Comply with legal obligations</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Data Protection */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
              <Card className="bg-white border border-amber-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-slate-800">
                    <Lock className="h-5 w-5 text-amber-400" />
                    Data Protection & Security
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-slate-600 space-y-4">
                  <p>
                    We implement appropriate technical and organizational measures to protect your personal information:
                  </p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>SSL encryption for data transmission</li>
                    <li>Secure servers and database protection</li>
                    <li>Regular security audits and updates</li>
                    <li>Access controls and authentication</li>
                    <li>Employee training on data protection</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Your Rights */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}>
              <Card className="bg-white border border-amber-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-slate-800">
                    <UserCheck className="h-5 w-5 text-amber-400" />
                    Your Rights
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-slate-600 space-y-4">
                  <p>You have the right to:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Access your personal information</li>
                    <li>Correct inaccurate information</li>
                    <li>Request deletion of your data</li>
                    <li>Opt-out of marketing communications</li>
                    <li>Request data portability</li>
                    <li>Object to processing of your data</li>
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Information */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }}>
              <Card className="bg-white border border-amber-200 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-slate-800">Contact Us</CardTitle>
                </CardHeader>
                <CardContent className="text-slate-600 space-y-4">
                  <p>
                    If you have any questions about this Privacy Policy or how we handle your data,
                    please contact us:
                  </p>
                  <div className="space-y-2">
                    <p><strong>Email:</strong> Repatikosamrk@gmail.com</p>
                    <p><strong>Phone:</strong> +91 9390207696, +91 9392350441</p>
                    <p><strong>Address:</strong> Vishakapatnam, India</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ✅ Footer Added */}
      <Footer />
    </div>
  );
}
