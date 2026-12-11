'use client';

import React from 'react';

export function ServiceArchitectureVisual({ serviceId }: { serviceId: string | null }) {
  switch (serviceId) {
    case 'website-development':
      return (
        <svg viewBox="0 0 320 132" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="24" y="14" width="272" height="104" rx="10" fill="#111623" stroke="rgba(255,255,255,0.12)" />
          <path d="M24 34H296" stroke="rgba(255,255,255,0.09)" />
          <rect x="38" y="21" width="44" height="5" rx="2.5" fill="#3563FF" opacity="0.8" />
          <rect x="234" y="21" width="48" height="5" rx="2.5" fill="rgba(255,255,255,0.16)" />
          <rect x="38" y="46" width="112" height="12" rx="3" fill="rgba(255,255,255,0.9)" />
          <rect x="38" y="64" width="84" height="6" rx="3" fill="rgba(255,255,255,0.28)" />
          <rect x="38" y="75" width="72" height="6" rx="3" fill="rgba(255,255,255,0.18)" />
          <rect x="38" y="90" width="54" height="16" rx="8" fill="#3563FF" />
          <rect x="172" y="46" width="110" height="60" rx="8" fill="rgba(53,99,255,0.14)" stroke="rgba(53,99,255,0.45)" />
          <path d="M188 90L214 68L236 82L266 56" stroke="#3563FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="266" cy="56" r="3.5" fill="#0EA5E9" />
        </svg>
      );

    case 'mobile-development':
      return (
        <svg viewBox="0 0 320 132" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="78" y="16" width="72" height="104" rx="12" fill="#111623" stroke="rgba(255,255,255,0.14)" />
          <rect x="102" y="22" width="24" height="3.5" rx="1.75" fill="rgba(255,255,255,0.2)" />
          <rect x="88" y="34" width="52" height="28" rx="6" fill="rgba(53,99,255,0.22)" stroke="#3563FF" strokeWidth="1" />
          <rect x="88" y="70" width="52" height="10" rx="4" fill="rgba(255,255,255,0.1)" />
          <rect x="88" y="86" width="52" height="22" rx="6" fill="rgba(255,255,255,0.06)" />
          <rect x="170" y="10" width="72" height="112" rx="12" fill="#141A29" stroke="rgba(53,99,255,0.48)" />
          <rect x="194" y="17" width="24" height="3.5" rx="1.75" fill="#0EA5E9" />
          <rect x="180" y="29" width="52" height="10" rx="3" fill="rgba(255,255,255,0.85)" />
          <rect x="180" y="45" width="38" height="5" rx="2.5" fill="rgba(255,255,255,0.25)" />
          <rect x="180" y="58" width="24" height="26" rx="5" fill="#3563FF" />
          <rect x="208" y="58" width="24" height="26" rx="5" fill="rgba(255,255,255,0.12)" />
          <rect x="180" y="92" width="52" height="18" rx="6" fill="rgba(255,255,255,0.08)" />
        </svg>
      );

    case 'hosting-solutions':
      return (
        <svg viewBox="0 0 320 132" fill="none" className="w-full h-full" aria-hidden="true">
          <path d="M90 66H230" stroke="rgba(53,99,255,0.4)" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M160 28V104" stroke="rgba(53,99,255,0.4)" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="44" y="44" width="68" height="44" rx="8" fill="#111623" stroke="rgba(255,255,255,0.14)" />
          <rect x="54" y="56" width="48" height="6" rx="3" fill="rgba(255,255,255,0.25)" />
          <rect x="54" y="68" width="32" height="6" rx="3" fill="#3563FF" />
          <rect x="126" y="34" width="68" height="64" rx="10" fill="#151C2D" stroke="#3563FF" strokeWidth="1.4" />
          <rect x="138" y="48" width="44" height="7" rx="3.5" fill="rgba(255,255,255,0.9)" />
          <rect x="138" y="61" width="44" height="7" rx="3.5" fill="rgba(53,99,255,0.45)" />
          <rect x="138" y="74" width="28" height="7" rx="3.5" fill="#0EA5E9" />
          <rect x="208" y="44" width="68" height="44" rx="8" fill="#111623" stroke="rgba(255,255,255,0.14)" />
          <rect x="218" y="56" width="48" height="6" rx="3" fill="rgba(255,255,255,0.25)" />
          <rect x="218" y="68" width="36" height="6" rx="3" fill="#3563FF" />
        </svg>
      );

    case 'domain-registration':
      return (
        <svg viewBox="0 0 320 132" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="34" y="22" width="252" height="32" rx="9" fill="#141A29" stroke="#3563FF" strokeWidth="1.2" />
          <rect x="48" y="34" width="118" height="8" rx="4" fill="rgba(255,255,255,0.88)" />
          <rect x="228" y="31" width="44" height="14" rx="7" fill="#3563FF" />
          <rect x="34" y="66" width="252" height="44" rx="9" fill="#111623" stroke="rgba(255,255,255,0.12)" />
          <rect x="48" y="79" width="28" height="6" rx="2" fill="#0EA5E9" />
          <rect x="86" y="79" width="96" height="6" rx="3" fill="rgba(255,255,255,0.45)" />
          <rect x="234" y="79" width="38" height="6" rx="3" fill="#3563FF" />
          <rect x="48" y="93" width="28" height="6" rx="2" fill="rgba(255,255,255,0.35)" />
          <rect x="86" y="93" width="116" height="6" rx="3" fill="rgba(255,255,255,0.22)" />
          <rect x="234" y="93" width="38" height="6" rx="3" fill="rgba(255,255,255,0.3)" />
        </svg>
      );

    case 'dashboards-admin-panels':
      return (
        <svg viewBox="0 0 320 132" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="28" y="16" width="264" height="100" rx="10" fill="#111623" stroke="rgba(255,255,255,0.12)" />
          <rect x="40" y="28" width="46" height="76" rx="6" fill="rgba(255,255,255,0.05)" />
          <rect x="48" y="38" width="30" height="6" rx="3" fill="#3563FF" />
          <rect x="48" y="51" width="26" height="5" rx="2.5" fill="rgba(255,255,255,0.22)" />
          <rect x="48" y="62" width="22" height="5" rx="2.5" fill="rgba(255,255,255,0.16)" />
          <rect x="98" y="28" width="54" height="28" rx="6" fill="rgba(53,99,255,0.18)" stroke="rgba(53,99,255,0.4)" />
          <rect x="160" y="28" width="54" height="28" rx="6" fill="rgba(255,255,255,0.06)" />
          <rect x="222" y="28" width="56" height="28" rx="6" fill="rgba(255,255,255,0.06)" />
          <rect x="98" y="64" width="180" height="40" rx="6" fill="rgba(255,255,255,0.04)" />
          <rect x="114" y="84" width="14" height="14" rx="2" fill="rgba(53,99,255,0.5)" />
          <rect x="136" y="76" width="14" height="22" rx="2" fill="#3563FF" />
          <rect x="158" y="80" width="14" height="18" rx="2" fill="rgba(53,99,255,0.6)" />
          <rect x="180" y="70" width="14" height="28" rx="2" fill="#3563FF" />
          <rect x="202" y="74" width="14" height="24" rx="2" fill="#0EA5E9" />
          <rect x="224" y="79" width="14" height="19" rx="2" fill="rgba(53,99,255,0.55)" />
          <rect x="246" y="68" width="14" height="30" rx="2" fill="#3563FF" />
        </svg>
      );

    case 'crm-systems':
      return (
        <svg viewBox="0 0 320 132" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="28" y="20" width="78" height="92" rx="8" fill="#111623" stroke="rgba(255,255,255,0.12)" />
          <rect x="38" y="30" width="38" height="5" rx="2.5" fill="rgba(255,255,255,0.45)" />
          <rect x="38" y="44" width="58" height="22" rx="5" fill="rgba(255,255,255,0.07)" />
          <rect x="38" y="72" width="58" height="22" rx="5" fill="rgba(255,255,255,0.07)" />
          <rect x="121" y="20" width="78" height="92" rx="8" fill="#141A29" stroke="#3563FF" strokeWidth="1.2" />
          <rect x="131" y="30" width="42" height="5" rx="2.5" fill="#3563FF" />
          <rect x="131" y="44" width="58" height="26" rx="5" fill="rgba(53,99,255,0.22)" />
          <rect x="131" y="76" width="58" height="22" rx="5" fill="rgba(255,255,255,0.08)" />
          <rect x="214" y="20" width="78" height="92" rx="8" fill="#111623" stroke="rgba(255,255,255,0.12)" />
          <rect x="224" y="30" width="36" height="5" rx="2.5" fill="#0EA5E9" />
          <rect x="224" y="44" width="58" height="22" rx="5" fill="rgba(14,165,233,0.2)" />
        </svg>
      );

    case 'saas-development':
      return (
        <svg viewBox="0 0 320 132" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="92" y="14" width="136" height="28" rx="7" fill="#151C2D" stroke="#3563FF" strokeWidth="1.2" />
          <rect x="108" y="25" width="68" height="6" rx="3" fill="rgba(255,255,255,0.85)" />
          <rect x="196" y="25" width="16" height="6" rx="3" fill="#0EA5E9" />
          <path d="M160 42V58M160 58H72V70M160 58V70M160 58H248V70" stroke="rgba(53,99,255,0.55)" strokeWidth="1.4" />
          <rect x="34" y="70" width="76" height="44" rx="8" fill="#111623" stroke="rgba(255,255,255,0.14)" />
          <rect x="46" y="83" width="52" height="5" rx="2.5" fill="rgba(255,255,255,0.4)" />
          <rect x="46" y="95" width="34" height="5" rx="2.5" fill="#3563FF" />
          <rect x="122" y="70" width="76" height="44" rx="8" fill="#111623" stroke="rgba(255,255,255,0.14)" />
          <rect x="134" y="83" width="52" height="5" rx="2.5" fill="rgba(255,255,255,0.4)" />
          <rect x="134" y="95" width="34" height="5" rx="2.5" fill="#3563FF" />
          <rect x="210" y="70" width="76" height="44" rx="8" fill="#111623" stroke="rgba(255,255,255,0.14)" />
          <rect x="222" y="83" width="52" height="5" rx="2.5" fill="rgba(255,255,255,0.4)" />
          <rect x="222" y="95" width="34" height="5" rx="2.5" fill="#0EA5E9" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 320 132" fill="none" className="w-full h-full" aria-hidden="true">
          <rect x="32" y="18" width="256" height="96" rx="10" fill="#111623" stroke="rgba(255,255,255,0.1)" />
          <path d="M52 84L98 54L142 74L198 40L264 62" stroke="#3563FF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="98" cy="54" r="3.5" fill="#3563FF" />
          <circle cx="198" cy="40" r="4" fill="#0EA5E9" />
          <rect x="52" y="34" width="64" height="6" rx="3" fill="rgba(255,255,255,0.22)" />
          <rect x="52" y="96" width="124" height="5" rx="2.5" fill="rgba(255,255,255,0.12)" />
          <rect x="216" y="96" width="48" height="5" rx="2.5" fill="rgba(53,99,255,0.45)" />
        </svg>
      );
  }
}
