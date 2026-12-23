import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import AnimatedContent from '@/components/AnimatedContent';
import {
 Target, Shield, Award, Zap, FileText, Users,
 CheckCircle, ArrowRight, TrendingUp
} from 'lucide-react';
import { UHAnalytics } from '@/lib/analytics';
import MeetTheHive from '@/components/MeetTheHive';

const AboutPage = () => {
 const differentiators = [
 {
 icon: Users,
 title:"Senior Expertise",
 description:"Our work is led by a cloud solution architect with about 10 years of Microsoft experience."
 },
 {
 icon: Shield,
 title:"Security-First Design",
 description:"Every solution is architected with Zero Trust principles and compliance requirements built in from day one."
 },
 {
 icon: Award,
 title:"No Lock-In",
 description:"Everything we set up lives in a tenant you own. If you leave, it all stays with you."
 },
 {
 icon: Zap,
 title:"Fast Delivery",
 description:"Agile methodology and proven frameworks enable us to deliver tangible results in weeks, not months."
 },
 {
 icon: FileText,
 title:"Clear Documentation",
 description:"Comprehensive runbooks, architecture diagrams, and knowledge transfer ensure your team's success."
 },
 {
 icon: TrendingUp,
 title:"Measurable Outcomes",
 description:"We define success metrics upfront and track progress with data-driven KPIs throughout engagements."
 }
 ];

 const team = [
 {
 role:"Senior Consultant",
 icon: Users,
 description:"Strategic advisors who align technology initiatives with business objectives and drive executive-level decision-making."
 },
 {
 role:"Solutions Architect",
 icon: Target,
 description:"Technical experts who design scalable, resilient systems leveraging cloud-native and hybrid architectures."
 },
 {
 role:"Security Lead",
 icon: Shield,
 description:"Specialists in Zero Trust, compliance frameworks, and threat modeling across all solution domains."
 },
 {
 role:"DevOps Engineer",
 icon: Zap,
 description:"Automation experts who build CI/CD pipelines, infrastructure as code, and observability platforms."
 }
 ];

 const facts = [
 { value:"24h", label:"Response guarantee", text:"On every support request, usually picked up in under 30 minutes." },
 { value:"100%", label:"Microsoft certified", text:"Every team member holds a Microsoft certification." },
 { value:"3", label:"Apps of our own", text:"Zaylo, Skolza and HALA, designed, built and run by us." },
 { value:"50+", label:"Free guides", text:"Practical Microsoft 365 guides, open to everyone on our blog." }
 ];

 const structuredData = {
"@context":"https://schema.org",
"@type":"AboutPage",
"mainEntity": {
"@type":"Organization",
"name":"Unified Hive",
"description":"Empowering organizations to innovate responsibly and deliver measurable business outcomes through expert IT consulting.",
"logo":"https://www.unifiedhive.com/logo-512.png",
"url":"https://www.unifiedhive.com",
"foundingDate":"2024"
 }
 };

 const breadcrumbData = {
"@context":"https://schema.org",
"@type":"BreadcrumbList",
"itemListElement": [
 {
"@type":"ListItem",
"position": 1,
"name":"Home",
"item":"https://www.unifiedhive.com/"
 },
 {
"@type":"ListItem",
"position": 2,
"name":"About",
"item":"https://www.unifiedhive.com/about"
 }
 ]
 };

 return (
 <>
 <Helmet>
 <title>About Unified Hive | Microsoft 365, Security & Managed IT Partner</title>
 <meta name="description" content="Unified Hive is a remote-first technology partner that helps growing organizations worldwide secure, automate and manage Microsoft 365, with a global help desk for their people."/>
 <meta property="og:title" content="About Unified Hive | Microsoft 365, Security & Managed IT Partner"/>
 <meta property="og:description" content="Learn about Unified Hive's mission and team of IT experts."/>
 <meta property="og:image" content="https://www.unifiedhive.com/og/default.jpg"/>
 <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
 <script type="application/ld+json">{JSON.stringify(breadcrumbData)}</script>
 </Helmet>


 <div className="pt-20"id="about-content"data-analytics-view="about_page">
 {/* Hero Section */}
 <section className="bg-gradient-to-br from-[#001F3F] via-[#003366] to-[#001F3F] text-white py-20">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
 <AnimatedContent type="text"className="text-center">
 <h1 className="text-4xl md:text-5xl font-bold mb-6 font-heading">
 About Unified Hive
 </h1>
 <p className="text-xl text-gray-200 max-w-3xl mx-auto">
 A remote-first technology partner that helps growing organizations secure, automate and manage Microsoft 365, and supports their people wherever they work
 </p>
 </AnimatedContent>
 </div>
 </section>

 {/* Mission Statement */}
 <section className="section-dark py-20">
 <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
 <AnimatedContent type="fade"className="text-center">
 <AnimatedContent type="icon"delay={0.2}>
 <div className="bg-[#FFD700] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
 <Target size={40} className="text-foreground"aria-hidden="true"/>
 </div>
 </AnimatedContent>
 <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-heading">
 Our Mission
 </h2>
 <p className="text-xl text-muted-foreground leading-relaxed">
 To give growing organizations <span className="font-semibold text-[#06B6D4]">enterprise-grade IT</span> without enterprise-sized overhead: a secure, well-governed Microsoft 365 environment, automated busywork, and <span className="font-semibold text-[#06B6D4]">reliable support for every employee</span>, in every time zone. We believe in transparency, collaboration, and empowering our clients with the knowledge and tools to sustain success long after our engagement ends.
 </p>
 </AnimatedContent>
 </div>
 </section>

 {/* Differentiators */}
 <section className="section-elevated py-20">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
 <AnimatedContent type="text"className="text-center mb-16">
 <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-heading">
 What Sets Us Apart
 </h2>
 <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
 How we work, on every engagement
 </p>
 </AnimatedContent>

 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
 {differentiators.map((item, index) => (
 <AnimatedContent type="fade"key={index} delay={index * 0.1}>
 <div className="glass-card p-6">
 <AnimatedContent type="icon"delay={index * 0.1 + 0.2}>
 <div className="bg-[#FFD700] w-14 h-14 rounded-lg flex items-center justify-center mb-4">
 <item.icon size={28} className="text-foreground"aria-hidden="true"/>
 </div>
 </AnimatedContent>
 <h3 className="text-xl font-semibold text-foreground mb-3 font-heading">
 {item.title}
 </h3>
 <p className="text-muted-foreground">
 {item.description}
 </p>
 </div>
 </AnimatedContent>
 ))}
 </div>
 </div>
 </section>

 {/* Team Section */}
 <section className="section-dark py-20">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
 <AnimatedContent type="text"className="text-center mb-16">
 <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-heading">
 Who you work with
 </h2>
 <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
 The roles behind every engagement
 </p>
 </AnimatedContent>

 <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
 {team.map((member, index) => (
 <AnimatedContent type="fade"key={index} delay={index * 0.1}>
 <div className="bg-gradient-to-br from-[#001F3F] to-[#003366] text-white rounded-lg p-6 text-center h-full">
 <AnimatedContent type="icon"delay={index * 0.1 + 0.2}>
 <div className="bg-[#FFD700] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
 <member.icon size={32} className="text-foreground"aria-hidden="true"/>
 </div>
 </AnimatedContent>
 <h3 className="text-xl font-semibold mb-3 font-heading">
 {member.role}
 </h3>
 <p className="text-gray-200 text-sm">
 {member.description}
 </p>
 </div>
 </AnimatedContent>
 ))}
 </div>
 </div>
 </section>

 {/* Facts we can stand behind */}
 <section className="section-elevated py-20">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
 <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 font-heading text-center">What you can count on</h2>
 <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
 {facts.map((f) => (
 <div key={f.label} className="glass-card p-6 flex flex-col">
 <dt className="order-2 mt-3 font-semibold text-foreground font-heading">{f.label}</dt>
 <dd className="order-1 text-4xl font-extrabold font-heading text-gradient">{f.value}</dd>
 <dd className="order-3 mt-1 text-sm text-muted-foreground">{f.text}</dd>
 </div>
 ))}
 </dl>
 <p className="mt-10 text-center text-muted-foreground max-w-2xl mx-auto">We also help organizations get ready for SOC 2, ISO 27001 and HIPAA. <Link to="/trust-center" className="font-semibold text-[#06B6D4] hover:underline">See how we handle security</Link></p>
 </div>
 </section>

 <MeetTheHive />

 {/* Culture Section */}
 <section className="dark bg-[#0C0E11] text-white py-20">
 <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
 <AnimatedContent type="text"className="text-center mb-12">
 <h2 className="text-3xl md:text-4xl font-bold mb-6 font-heading">
 Our Culture
 </h2>
 <p className="text-xl text-gray-200 max-w-3xl mx-auto">
 We foster an environment of collaboration, knowledge-sharing, and continuous improvement
 </p>
 </AnimatedContent>

 <div className="grid md:grid-cols-3 gap-8">
 <AnimatedContent type="fade"delay={0.1} className="text-center">
 <div className="bg-[#FFD700] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
 <Users size={32} className="text-foreground"aria-hidden="true"/>
 </div>
 <h3 className="text-xl font-semibold mb-3 font-heading">Collaborative</h3>
 <p className="text-gray-300">
 We work as one team with our clients, sharing knowledge and building solutions together.
 </p>
 </AnimatedContent>

 <AnimatedContent type="fade"delay={0.2} className="text-center">
 <div className="bg-[#FFD700] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
 <FileText size={32} className="text-foreground"aria-hidden="true"/>
 </div>
 <h3 className="text-xl font-semibold mb-3 font-heading">Knowledge-Sharing</h3>
 <p className="text-gray-300">
 Comprehensive documentation and training ensure sustainable success beyond our engagement.
 </p>
 </AnimatedContent>

 <AnimatedContent type="fade"delay={0.3} className="text-center">
 <div className="bg-[#FFD700] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
 <TrendingUp size={32} className="text-foreground"aria-hidden="true"/>
 </div>
 <h3 className="text-xl font-semibold mb-3 font-heading">Continuous Improvement</h3>
 <p className="text-gray-300">
 We stay ahead of industry trends and continuously refine our methodologies.
 </p>
 </AnimatedContent>
 </div>
 </div>
 </section>

 {/* CTA Section */}
 <section className="section-dark py-20"data-analytics-view="about_cta">
 <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
 <AnimatedContent type="text">
 <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 font-heading">
 Let's Work Together
 </h2>
 <p className="text-xl text-muted-foreground mb-8">
 Tell us where you are today and we'll suggest a sensible first step.
 </p>
 <div className="flex flex-col sm:flex-row gap-4 justify-center">
 <Button
 asChild
 className="bg-[#FFD700] hover:bg-[#E5C100] text-[#0C0E11] font-semibold text-lg px-10 py-6 transition-all duration-200 hover:shadow-xl dark:shadow-black/30 tap-target"
 onClick={() => UHAnalytics.trackClick('book_demo', 'about_cta')}
 >
 <Link to="/book-demo">
 Book Demo
 <ArrowRight className="ml-2" size={20} aria-hidden="true"/>
 </Link>
 </Button>
 <Button
 asChild
 variant="outline"
 className="border-2 border-[#001F3F] dark:border-white text-foreground hover:bg-[#001F3F] dark:hover:bg-white hover:text-white dark:hover:text-foreground font-semibold text-lg px-10 py-6 transition-all duration-200 tap-target"
 onClick={() => UHAnalytics.trackClick('contact_us', 'about_cta')}
 >
 <Link to="/contact">
 Contact Us
 </Link>
 </Button>
 </div>
 </AnimatedContent>
 </div>
 </section>
 </div>
 </>
 );
};

export default AboutPage;