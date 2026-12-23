import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Button } from '@/components/ui/button';
import { ChevronDown, Loader2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { submitLead } from '@/lib/submitLead';
import { useLocation } from 'react-router-dom';

const PricingEngagePage = () => {
 const { search } = useLocation();
 const queryParams = new URLSearchParams(search);
 const preSelectedPlan = queryParams.get('plan') || '';

 const [formData, setFormData] = useState({
 name: '',
 email: '',
 company: '',
 region: 'North America',
 plan: preSelectedPlan,
 notes: ''
 });
 const [isSubmitting, setIsSubmitting] = useState(false);
 const { toast } = useToast();

 const handleInputChange = (e) => {
 setFormData({ ...formData, [e.target.name]: e.target.value });
 };

 const handleSubmit = async (e) => {
 e.preventDefault();
 setIsSubmitting(true);
 try {
 const ref = await submitLead({ kind: 'pricing', name: formData.name, email: formData.email, company: formData.company, region: formData.region, plan: formData.plan, message: formData.notes });

 toast({
 title:"We have your enquiry",
 description:`We will reply within 24 hours. Reference: ${ref}`,
 });
 setFormData({ name: '', email: '', company: '', region: 'North America', plan: '', notes: '' });
 } catch (error) {
 toast({ variant:"destructive", title:"Not sent yet", description: error.message});
 } finally {
 setIsSubmitting(false);
 }
 };

 const comparisonData = [
 { feature:"Support hours", individual:"Working hours", startup:"Working hours", smb:"Working hours", enterprise:"24/7 dedicated"},
 { feature:"Response guarantee", individual:"24 hours", startup:"24 hours", smb:"24 hours", enterprise:"1 hour for critical issues"},
 { feature:"Microsoft 365", individual:"Help with your account", startup:"Administration", smb:"Administration and governance", enterprise:"Governance and Copilot readiness"},
 { feature:"Security", individual:"MFA and account security", startup:"MFA and Conditional Access", smb:"Defender monitoring", enterprise:"Zero Trust implementation"},
 { feature:"Devices", individual:"Your laptop and phone", startup:"Setup for new starters", smb:"Managed with Intune", enterprise:"Managed with Intune"},
 { feature:"Automations", individual:"-", startup:"5 a month", smb:"20 a month", enterprise:"Unlimited"},
 { feature:"Compliance", individual:"-", startup:"-", smb:"SOC 2 readiness", enterprise:"SOC 2, ISO 27001 and HIPAA readiness"},
 { feature:"Strategy calls", individual:"-", startup:"Monthly", smb:"Every two weeks", enterprise:"Quarterly business reviews"},
 ];

 return (
 <>
 <Helmet>
 <title>Pricing & Engagement | Unified Hive</title>
 <meta name="description"content="Detailed pricing plans and engagement models for Unified Hive IT consulting services."/>
 </Helmet>
 
 <div className="pt-20">
 <section className="bg-[#001F3F] text-white py-12 md:py-20 text-center">
 <div className="max-w-4xl mx-auto px-4">
 <h1 className="text-3xl md:text-5xl font-bold font-heading mb-6">Plans and pricing</h1>
 <p className="text-lg md:text-xl text-gray-300">Support, security and automation for Microsoft 365. Working hours are Monday to Friday, 9am to 6pm US Eastern.</p>
 </div>
 </section>

 <section className="py-12 md:py-20 bg-white dark:bg-[#121519]">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
 <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 md:mb-12 text-center font-heading">Compare plans</h2>
 {/* Responsive table wrapper */}
 <div className="overflow-x-auto border rounded-lg shadow-sm">
 <table className="w-full border-collapse min-w-[820px]">
 <thead>
 <tr className="bg-gray-50 dark:bg-[#0C0E11]">
 <th className="p-4 text-left font-bold text-foreground font-heading border-b-2 border-gray-200 dark:border-white/[0.06]">Feature</th>
 <th className="p-4 text-center font-bold text-foreground font-heading border-b-2 border-gray-200 dark:border-white/[0.06]">Individuals</th>
 <th className="p-4 text-center font-bold text-foreground font-heading border-b-2 border-gray-200 dark:border-white/[0.06]">Startups</th>
 <th className="p-4 text-center font-bold text-foreground font-heading border-b-2 border-gray-200 dark:border-white/[0.06]">SMB</th>
 <th className="p-4 text-center font-bold text-foreground font-heading border-b-2 border-gray-200 dark:border-white/[0.06] bg-[#FFD700]/10">Enterprise</th>
 </tr>
 </thead>
 <tbody>
 {comparisonData.map((row, i) => (
 <tr key={i} className="hover:bg-gray-50 dark:hover:bg-white/[0.03] transition-colors">
 <td className="p-4 border-b border-gray-100 dark:border-white/[0.06] font-medium text-muted-foreground">{row.feature}</td>
 <td className="p-4 border-b border-gray-100 dark:border-white/[0.06] text-center text-muted-foreground">{row.individual}</td>
 <td className="p-4 border-b border-gray-100 dark:border-white/[0.06] text-center text-muted-foreground">{row.startup}</td>
 <td className="p-4 border-b border-gray-100 dark:border-white/[0.06] text-center text-muted-foreground">{row.smb}</td>
 <td className="p-4 border-b border-gray-100 dark:border-white/[0.06] text-center text-foreground font-bold bg-[#FFD700]/5">{row.enterprise}</td>
 </tr>
 ))}
 </tbody>
 </table>
 </div>
 </div>
 </section>

 <section className="py-12 md:py-20 bg-gray-50 dark:bg-[#0C0E11]">
 <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 lg:gap-16">
 <div>
 <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8 font-heading">Frequently Asked Questions</h2>
 <div className="space-y-4">
 <details className="bg-white dark:bg-[#121519] p-6 rounded-lg shadow-sm group">
 <summary className="font-bold text-foreground cursor-pointer flex justify-between items-center font-heading list-none">
 Can I switch plans later? <ChevronDown className="group-open:rotate-180 transition-transform"/>
 </summary>
 <p className="mt-4 text-muted-foreground">Yes, you can upgrade or downgrade your plan at any time. Changes take effect in the next billing cycle.</p>
 </details>
 <details className="bg-white dark:bg-[#121519] p-6 rounded-lg shadow-sm group">
 <summary className="font-bold text-foreground cursor-pointer flex justify-between items-center font-heading list-none">
 Do you offer custom consulting? <ChevronDown className="group-open:rotate-180 transition-transform"/>
 </summary>
 <p className="mt-4 text-muted-foreground">Absolutely. Our Enterprise plan is fully customizable, and we also offer project-based consulting rates.</p>
 </details>
 <details className="bg-white dark:bg-[#121519] p-6 rounded-lg shadow-sm group">
 <summary className="font-bold text-foreground cursor-pointer flex justify-between items-center font-heading list-none">
 What is your cancellation policy? <ChevronDown className="group-open:rotate-180 transition-transform"/>
 </summary>
 <p className="mt-4 text-muted-foreground">Monthly plans can be cancelled with 30 days notice. Annual plans are non-refundable but can be transferred.</p>
 </details>
 </div>
 </div>

 <div className="bg-white dark:bg-[#121519] p-6 md:p-8 rounded-xl shadow-lg dark:shadow-black/20 border border-gray-100 dark:border-white/[0.06]">
 <h2 className="text-xl md:text-2xl font-bold text-foreground mb-6 font-heading">Start Your Engagement</h2>
 <form onSubmit={handleSubmit} className="space-y-4">
 <div className="grid md:grid-cols-2 gap-4">
 <div>
 <label htmlFor="price-name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
 <input required type="text"id="price-name" name="name"value={formData.name} onChange={handleInputChange} className="w-full p-3 border rounded-lg text-base"/>
 </div>
 <div>
 <label htmlFor="price-email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
 <input required type="email"id="price-email" name="email"value={formData.email} onChange={handleInputChange} className="w-full p-3 border rounded-lg text-base"/>
 </div>
 </div>
 
 <div className="grid md:grid-cols-2 gap-4">
 <div>
 <label htmlFor="price-company" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Company</label>
 <input type="text"id="price-company" name="company"value={formData.company} onChange={handleInputChange} className="w-full p-3 border rounded-lg text-base"/>
 </div>
 <div>
 <label htmlFor="price-region" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Region</label>
 <select id="price-region" name="region"value={formData.region} onChange={handleInputChange} className="w-full p-3 border rounded-lg bg-white dark:bg-[#121519] text-foreground text-base">
 <option>North America</option>
 <option>Europe</option>
 <option>Middle East</option>
 <option>Asia Pacific</option>
 <option>Other</option>
 </select>
 </div>
 </div>

 <div>
 <label htmlFor="price-plan" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Interested Plan</label>
 <select id="price-plan" name="plan"value={formData.plan} onChange={handleInputChange} className="w-full p-3 border rounded-lg bg-white dark:bg-[#121519] text-foreground text-base">
 <option value="">Select a plan...</option>
 <option value="Free Consulting">Free Consulting</option>
 <option value="Individuals">Individuals</option>
 <option value="Startups">Startups</option>
 <option value="SMB">SMB</option>
 <option value="Enterprise">Enterprise</option>
 </select>
 </div>

 <div>
 <label htmlFor="price-notes" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Additional Notes</label>
 <textarea id="price-notes" name="notes"value={formData.notes} onChange={handleInputChange} rows={3} className="w-full p-3 border rounded-lg text-base"></textarea>
 </div>

 <Button type="submit"className="w-full bg-[#FFD700] text-[#0C0E11] hover:bg-[#E5C100] font-bold py-4 min-h-[50px]"disabled={isSubmitting}>
 {isSubmitting ? <Loader2 className="animate-spin"/> :"Send enquiry"}
 </Button>
 </form>
 </div>
 </div>
 </section>
 </div>
 </>
 );
};

export default PricingEngagePage;