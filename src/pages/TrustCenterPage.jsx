import React from 'react';
import { Helmet } from 'react-helmet';
import AnimatedContent from '@/components/AnimatedContent';
import { FRAMEWORKS } from '@/components/TrustSignals';
import { Shield, Lock, Server, FileCheck } from 'lucide-react';

const TrustCenterPage = () => {
 return (
 <>
 <Helmet>
 <title>Trust Center | Unified Hive</title>
 <meta name="description"content="Unified Hive Trust Center: how we handle security, data privacy and support, and how we help clients prepare for SOC 2, ISO 27001 and HIPAA."/>
 </Helmet>
 
 <div className="pt-24 pb-16 bg-white dark:bg-[#121519]">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
 <AnimatedContent type="text"className="mb-12">
 <h1 className="text-4xl font-bold text-[#001F3F] dark:text-white mb-4 font-heading">Trust Center</h1>
 <p className="text-xl text-muted-foreground">Security is not a feature; it's our foundation.</p>
 </AnimatedContent>

 <div className="grid md:grid-cols-2 gap-12">
 <div className="space-y-8">
 <section>
 <div className="flex items-center gap-3 mb-4">
 <Shield className="text-[#FFC107] w-8 h-8"/>
 <h2 className="text-2xl font-bold text-[#001F3F] dark:text-white font-heading">Security Measures</h2>
 </div>
 <p className="text-muted-foreground mb-4">We employ defense-in-depth strategies including:</p>
 <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
 <li>AES-256 encryption for data at rest</li>
 <li>TLS 1.3 for data in transit</li>
 <li>Multi-Factor Authentication (MFA) enforcement</li>
 <li>Regular penetration testing</li>
 </ul>
 </section>

 <section>
 <div className="flex items-center gap-3 mb-4">
 <FileCheck className="text-[#FFC107] w-8 h-8"/>
 <h2 className="text-2xl font-bold text-[#001F3F] dark:text-white font-heading">Compliance</h2>
 </div>
 <p className="text-muted-foreground">We help organizations achieve SOC 2, ISO 27001, HIPAA, GDPR and similar requirements. We find the gaps, put the controls in place and prepare the evidence. An independent auditor issues the SOC 2 report or ISO certificate.</p>
 <div className="flex flex-wrap gap-4 mt-4">
 {FRAMEWORKS.map((f) => <div key={f} className="border border-gray-200 dark:border-white/[0.06] rounded p-2 text-sm font-bold text-gray-700 dark:text-gray-300">{f} readiness</div>)}
 </div>
 </section>
 </div>

 <div className="space-y-8">
 <section>
 <div className="flex items-center gap-3 mb-4">
 <Server className="text-[#FFC107] w-8 h-8"/>
 <h2 className="text-2xl font-bold text-[#001F3F] dark:text-white font-heading">Support response</h2>
 </div>
 <p className="text-muted-foreground">We guarantee a response to every support request within 24 hours, and usually pick up in under 30 minutes. If something is wrong, <a href="/support" className="text-[#06B6D4] hover:text-[#001F3F] dark:hover:text-[#FFD700] underline">open a ticket</a>.</p>
 </section>

 <section>
 <div className="flex items-center gap-3 mb-4">
 <Lock className="text-[#FFC107] w-8 h-8"/>
 <h2 className="text-2xl font-bold text-[#001F3F] dark:text-white font-heading">Data Privacy</h2>
 </div>
 <p className="text-muted-foreground">
 We respect your data rights. Read our <a href="/privacy"className="text-[#06B6D4] hover:text-[#001F3F] dark:hover:text-[#FFD700] underline">Privacy Policy</a> to understand how we handle your information.
 </p>
 </section>
 </div>
 </div>
 </div>
 </div>
 </>
 );
};

export default TrustCenterPage;