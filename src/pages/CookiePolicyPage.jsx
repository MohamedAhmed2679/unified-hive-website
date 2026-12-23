import React from 'react';
import { Helmet } from 'react-helmet';
import AnimatedContent from '@/components/AnimatedContent';

const CookiePolicyPage = () => {
 return (
 <>
 <Helmet>
 <title>Cookie Policy | Unified Hive</title>
 <meta name="description"content="Cookie Policy explaining how Unified Hive uses cookies."/>
 </Helmet>
 <div className="pt-24 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
 <AnimatedContent type="text">
 <h1 className="text-3xl font-bold text-[#001F3F] dark:text-white mb-8 font-heading">Cookie Policy</h1>
 <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">Last updated: December 23, 2026</p>
 </AnimatedContent>
 
 <div className="space-y-6 text-gray-700 dark:text-gray-300">
 <AnimatedContent type="fade"delay={0.1}>
 <section>
 <h2 className="text-xl font-semibold text-[#001F3F] dark:text-white mb-3 font-heading">1. What Are Cookies</h2>
 <p>Cookies are small text files that are placed on your computer or mobile device by websites that you visit. They are widely used in order to make websites work, or work more efficiently, as well as to provide information to the owners of the site.</p>
 </section>
 </AnimatedContent>
 
 <AnimatedContent type="fade"delay={0.2}>
 <section>
 <h2 className="text-xl font-semibold text-[#001F3F] dark:text-white mb-3 font-heading">2. How We Use Cookies</h2>
 <p className="mb-2">This site stores a small amount of information in your browser so it works the way you left it. We do not use it to follow you around the web.</p>
 <ul className="list-disc ml-5 space-y-1">
 <li><strong>Your settings:</strong> light or dark theme, whether you closed this notice, and where you left the Hex and Buzz guide.</li>
 <li><strong>Live chat:</strong> our own Hex chat service may store an identifier so a conversation can continue between pages.</li>
 <li><strong>Analytics and advertising:</strong> none at the moment. If we add analytics, we will ask for your consent first and update this page.</li>
 </ul>
 </section>
 </AnimatedContent>

 <AnimatedContent type="fade"delay={0.3}>
 <section>
 <h2 className="text-xl font-semibold text-[#001F3F] dark:text-white mb-3 font-heading">3. Disabling Cookies</h2>
 <p>You can prevent the setting of cookies by adjusting the settings on your browser (see your browser Help for how to do this). Be aware that disabling cookies will affect the functionality of this and many other websites that you visit. Disabling cookies will usually result in also disabling certain functionality and features of the this site.</p>
 </section>
 </AnimatedContent>

 <AnimatedContent type="fade"delay={0.4}>
 <section>
 <h2 className="text-xl font-semibold text-[#001F3F] dark:text-white mb-3 font-heading">4. Third Party Cookies</h2>
 <p>In some special cases we also use cookies provided by trusted third parties. The following section details which third party cookies you might encounter through this site.</p>
 <ul className="list-disc ml-5 mt-2">
 <li>The contact page shows a Google Maps view of our office. Google may set its own cookies when the map loads.</li>
 <li>Booking links open Microsoft Bookings, and social links open each network. Those sites follow their own cookie policies.</li>
 </ul>
 </section>
 </AnimatedContent>
 </div>
 </div>
 </>
 );
};

export default CookiePolicyPage;