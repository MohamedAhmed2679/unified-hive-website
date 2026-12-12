import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import SeoHead from '@/components/seo/SeoHead';

const NotFoundPage = () => (
  <>
    <SeoHead
      title="Page not found | Unified Hive"
      description="This page doesn't exist. Explore Unified Hive's Microsoft 365, Intune, security and help desk services."
      path="/404"
      noindex
    />
    <div className="pt-20 min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-bold text-foreground font-heading mb-4">We couldn't find that page</h1>
      <p className="text-muted-foreground mb-8 max-w-md">The link may be old or mistyped. These are good places to start:</p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Button asChild className="btn-premium rounded-full px-6"><Link to="/">Home</Link></Button>
        <Button asChild variant="outline" className="rounded-full px-6"><Link to="/services">Services</Link></Button>
        <Button asChild variant="outline" className="rounded-full px-6"><Link to="/blog">Blog</Link></Button>
      </div>
    </div>
  </>
);

export default NotFoundPage;
