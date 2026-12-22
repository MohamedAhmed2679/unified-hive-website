import React from 'react';
import { ClipboardCheck } from 'lucide-react';
import AnimatedContent from '@/components/AnimatedContent';

/* Frameworks we help clients prepare for. These are a service, not certifications Unified Hive holds. */
export const FRAMEWORKS = ['SOC 2', 'ISO 27001', 'HIPAA', 'GDPR'];

const TrustSignals = () => (
  <section className="dark bg-[#121519] border-t border-b border-white/[0.06] py-16 px-4 sm:px-6 lg:px-8" aria-labelledby="compliance-help">
    <div className="max-w-3xl mx-auto text-center">
      <h2 id="compliance-help" className="text-2xl md:text-3xl font-bold font-heading text-white">We help organizations achieve SOC 2, ISO 27001, HIPAA and more</h2>
      <p className="mt-4 text-white/70">We find the gaps, put the security controls in place and prepare the evidence. An independent auditor issues the SOC 2 report or ISO certificate.</p>
      <ul className="mt-8 flex flex-wrap justify-center gap-3">
        {FRAMEWORKS.map((name, i) => (
          <li key={name}>
            <AnimatedContent type="fade" delay={i * 0.1}>
              <span className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-lg text-sm text-white/80">
                <ClipboardCheck size={16} className="text-[#FFD700]" aria-hidden="true" />{name} readiness
              </span>
            </AnimatedContent>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default TrustSignals;
