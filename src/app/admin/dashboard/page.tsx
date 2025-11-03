'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { 
  Briefcase, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  LogOut,
  Settings,
  BarChart3,
  Users,
  Building
} from 'lucide-react';
import { useRouter } from 'next/navigation';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  salary?: string;
  description?: string;
  applyUrl: string;
  isActive: boolean;
  createdAt: string;
}

interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  features?: string;
  isActive: boolean;
  createdAt: string;
}

export default function AdminDashboard() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [jobDialogOpen, setJobDialogOpen] = useState(false);
  const [serviceDialogOpen, setServiceDialogOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const router = useRouter();

  const [jobForm, setJobForm] = useState({
    title: '',
    company: '',
    location: '',
    salary: '',
    description: '',
    applyUrl: ''
  });

  const [serviceForm, setServiceForm] = useState({
    title: '',
    description: '',
    icon: '',
    features: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [jobsRes, servicesRes] = await Promise.all([
        fetch('/api/jobs'),
        fetch('/api/services')
      ]);

      const jobsData = await jobsRes.json();
      const servicesData = await servicesRes.json();

      setJobs(jobsData);
      setServices(servicesData);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleJobSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingJob ? `/api/jobs/${editingJob.id}` : '/api/jobs';
      const method = editingJob ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(jobForm)
      });

      if (response.ok) {
        setJobDialogOpen(false);
        setEditingJob(null);
        setJobForm({ title: '', company: '', location: '', salary: '', description: '', applyUrl: '' });
        fetchData();
      }
    } catch (error) {
      console.error('Error saving job:', error);
    }
  };

  const handleServiceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingService ? `/api/services/${editingService.id}` : '/api/services';
      const method = editingService ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(serviceForm)
      });

      if (response.ok) {
        setServiceDialogOpen(false);
        setEditingService(null);
        setServiceForm({ title: '', description: '', icon: '', features: '' });
        fetchData();
      }
    } catch (error) {
      console.error('Error saving service:', error);
    }
  };

  const handleLogout = () => {
    // Clear admin token and redirect to login
    document.cookie = 'admin-token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    router.push('/admin-login');
  };

  const editJob = (job: Job) => {
    setEditingJob(job);
    setJobForm({
      title: job.title,
      company: job.company,
      location: job.location,
      salary: job.salary || '',
      description: job.description || '',
      applyUrl: job.applyUrl
    });
    setJobDialogOpen(true);
  };

  const editService = (service: Service) => {
    setEditingService(service);
    setServiceForm({
      title: service.title,
      description: service.description,
      icon: service.icon,
      features: service.features || ''
    });
    setServiceDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-orange-50 to-amber-50 text-slate-800">
      {/* Header */}
      <header className="bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            {/* Logo */}
            <img
              src="/RKTECHGROUPLOGO2.jpg"
              alt="RKTECHGROUP Logo"
              className="w-10 h-10 rounded-lg object-contain"
            />
            <span className="text-xl font-bold">Admin Dashboard</span>
          </div>
          <Button 
            variant="outline" 
            onClick={handleLogout}
            className="border-white text-white hover:bg-white/20"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>


      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          {[
            { title: "Total Jobs", value: jobs.length, icon: <Briefcase className="h-5 w-5 text-orange-500" />, note: "Active job postings" },
            { title: "Services", value: services.length, icon: <Settings className="h-5 w-5 text-amber-500" />, note: "Available services" },
            { title: "Companies", value: new Set(jobs.map(j => j.company)).size, icon: <Building className="h-5 w-5 text-orange-500" />, note: "Partner companies" },
            { title: "Analytics", value: "24/7", icon: <BarChart3 className="h-5 w-5 text-amber-500" />, note: "System uptime" },
          ].map((item, i) => (
            <Card key={i} className="bg-white shadow-md border border-amber-300 hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-slate-600">{item.title}</CardTitle>
                {item.icon}
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-slate-800">{item.value}</div>
                <p className="text-xs text-slate-600">{item.note}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Tabs Section */}
        <Tabs defaultValue="jobs" className="space-y-6">
          <TabsList className="bg-orange-100 border border-amber-300">
            <TabsTrigger value="jobs" className="text-slate-800">Job Management</TabsTrigger>
            <TabsTrigger value="services" className="text-slate-800">Service Management</TabsTrigger>
          </TabsList>

          {/* Jobs Tab */}
          <TabsContent value="jobs" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Job Postings</h2>
              <Dialog open={jobDialogOpen} onOpenChange={setJobDialogOpen}>
                <DialogTrigger asChild>
                  <Button 
                    className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                    onClick={() => {
                      setEditingJob(null);
                      setJobForm({ title: '', company: '', location: '', salary: '', description: '', applyUrl: '' });
                    }}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Job
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-slate-800 border-white/20 text-white">
                  <DialogHeader>
                    <DialogTitle>{editingJob ? 'Edit Job' : 'Add New Job'}</DialogTitle>
                    <DialogDescription className="text-gray-300">
                      {editingJob ? 'Update the job posting details' : 'Create a new job posting'}
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleJobSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="title">Job Title</Label>
                        <Input
                          id="title"
                          value={jobForm.title}
                          onChange={(e) => setJobForm({...jobForm, title: e.target.value})}
                          required
                          className="bg-white/5 border-white/20"
                        />
                      </div>
                      <div>
                        <Label htmlFor="company">Company</Label>
                        <Input
                          id="company"
                          value={jobForm.company}
                          onChange={(e) => setJobForm({...jobForm, company: e.target.value})}
                          required
                          className="bg-white/5 border-white/20"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="location">Location</Label>
                        <Input
                          id="location"
                          value={jobForm.location}
                          onChange={(e) => setJobForm({...jobForm, location: e.target.value})}
                          required
                          className="bg-white/5 border-white/20"
                        />
                      </div>
                      <div>
                        <Label htmlFor="salary">Salary</Label>
                        <Input
                          id="salary"
                          value={jobForm.salary}
                          onChange={(e) => setJobForm({...jobForm, salary: e.target.value})}
                          className="bg-white/5 border-white/20"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="applyUrl">Apply URL</Label>
                      <Input
                        id="applyUrl"
                        value={jobForm.applyUrl}
                        onChange={(e) => setJobForm({...jobForm, applyUrl: e.target.value})}
                        required
                        className="bg-white/5 border-white/20"
                      />
                    </div>
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={jobForm.description}
                        onChange={(e) => setJobForm({...jobForm, description: e.target.value})}
                        className="bg-white/5 border-white/20"
                        rows={3}
                      />
                    </div>
                    <Button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-pink-600">
                      {editingJob ? 'Update Job' : 'Create Job'}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4">
              {jobs.map((job) => (
                <Card 
                  key={job.id} 
                  className="bg-gradient-to-br from-white via-orange-50 to-amber-50 border border-amber-200 shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-slate-800 font-semibold">{job.title}</CardTitle>
                        <CardDescription className="text-slate-600">
                          {job.company} • {job.location}
                        </CardDescription>
                        {job.salary && (
                          <Badge className="bg-amber-100 text-amber-600 border border-amber-300 mt-2">
                            {job.salary}
                          </Badge>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => editJob(job)}
                          className="border-amber-300 text-amber-500 hover:from-orange-700 hover:to-orange-600 bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 hover:text-white transition-all"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="border-red-300 text-red-500 bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 hover:from-orange-700 hover:to-orange-600 hover:text-white transition-all"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>

                  {job.description && (
                    <CardContent>
                      <p className="text-slate-600 text-sm">{job.description}</p>
                    </CardContent>
                  )}
                </Card>
              ))}
            </div>

          </TabsContent>

          {/* Services Tab */}
          <TabsContent value="services" className="space-y-6 bg-gradient-to-br from-white via-orange-50 to-amber-50 p-4 rounded-lg">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-slate-800">Services</h2>
              <Dialog open={serviceDialogOpen} onOpenChange={setServiceDialogOpen}>
                <DialogTrigger asChild>
                  <Button 
                    className="bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 hover:from-orange-700 hover:to-orange-600 text-white"
                    onClick={() => {
                      setEditingService(null);
                      setServiceForm({ title: '', description: '', icon: '', features: '' });
                    }}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Add Service
                  </Button>
                </DialogTrigger>

                <DialogContent className="bg-gradient-to-br from-white via-orange-50 to-amber-50 border border-amber-200 text-slate-800">
                  <DialogHeader>
                    <DialogTitle className="text-slate-800">{editingService ? 'Edit Service' : 'Add New Service'}</DialogTitle>
                    <DialogDescription className="text-slate-600">
                      {editingService ? 'Update the service details' : 'Create a new service offering'}
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleServiceSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="serviceTitle" className="text-slate-700">Service Title</Label>
                      <Input
                        id="serviceTitle"
                        value={serviceForm.title}
                        onChange={(e) => setServiceForm({...serviceForm, title: e.target.value})}
                        required
                        className="bg-white border border-amber-200 text-slate-800 placeholder-slate-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="serviceDescription" className="text-slate-700">Description</Label>
                      <Textarea
                        id="serviceDescription"
                        value={serviceForm.description}
                        onChange={(e) => setServiceForm({...serviceForm, description: e.target.value})}
                        required
                        className="bg-white border border-amber-200 text-slate-800 placeholder-slate-400"
                        rows={3}
                      />
                    </div>
                    <div>
                      <Label htmlFor="serviceIcon" className="text-slate-700">Icon (emoji or icon name)</Label>
                      <Input
                        id="serviceIcon"
                        value={serviceForm.icon}
                        onChange={(e) => setServiceForm({...serviceForm, icon: e.target.value})}
                        required
                        className="bg-white border border-amber-200 text-slate-800 placeholder-slate-400"
                      />
                    </div>
                    <div>
                      <Label htmlFor="serviceFeatures" className="text-slate-700">Features (optional)</Label>
                      <Textarea
                        id="serviceFeatures"
                        value={serviceForm.features}
                        onChange={(e) => setServiceForm({...serviceForm, features: e.target.value})}
                        className="bg-white border border-amber-200 text-slate-800 placeholder-slate-400"
                        rows={2}
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 hover:from-orange-700 hover:to-orange-600 text-white"
                    >
                      {editingService ? 'Update Service' : 'Create Service'}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service) => (
                <Card key={service.id} className="bg-gradient-to-br from-white via-orange-50 to-amber-50 border border-amber-200 shadow-md hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-orange-600 via-orange-500 to-orange-400 rounded-lg flex items-center justify-center">
                          <span className="text-lg text-white">{service.icon}</span>
                        </div>
                        <div>
                          <CardTitle className="text-slate-800 text-lg">{service.title}</CardTitle>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => editService(service)}
                          className="border-amber-300 text-amber-400 hover:bg-gradient-to-r hover:from-orange-700 hover:to-orange-600 hover:text-white"
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="border-red-300 text-red-500 hover:bg-gradient-to-r hover:from-orange-700 hover:to-orange-600 hover:text-white"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 text-sm">{service.description}</p>
                    {service.features && (
                      <p className="text-slate-600 text-xs mt-2">{service.features}</p>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}