import type { CaseStudy } from '@/components/FunctionalTesting/CaseStudiesSection/types';
import { Cross } from 'lucide-react';

export const crossbrowserTestingCaseStudies: CaseStudy[] = [
  {
    id: 'saas-platform',
    title: 'SaaS Platform — ',
    highlightedText: '84% fewer cross browser bugs reported by users',
    context:
      `User complaints about "the app doesn't work on my browser" were hitting support 10–15 times per month. Team tested on Chrome and occasionally Firefox. 35% of users were on Safari and mobile browsers — completely untested.`,
    whatWeDid:
      'Built a traffic-weighted test matrix covering 92% of their user base across 14 browser-device combinations. AI identified 8 high-risk pages with CSS compatibility issues. Visual and functional validation ran every sprint. Engineers investigated Safari-specific rendering quirks in the data table component and mobile touch event handling.',
    outcome: {
      label: 'Outcome',
      value: '0 → 12+ per sprint',
      description: 'Browser-specific defects caught pre-release: 0 → 12+ per sprint',
      highlights: [
        'Cross browser support tickets: 10–15/month → 2–3/month',
        'Browser-specific defects caught pre-release: 0 → 12+ per sprint',
        'User base coverage: from 2 browsers to 92% of actual traffic',
      ],
    },
  },
  {
    id: 'saas-platform',
    title: 'FinTech App — ',
    highlightedText: 'Consistent experience across 22 browser-device combinations',
    context:
      'Regulatory requirement: the application must function identically across all supported browsers. Previous audits flagged inconsistencies in form validation, document upload, and transaction confirmation flows across Safari, Firefox, and Edge.',
    whatWeDid:
      'AI mapped every interactive element across 340+ screens. Built a compliance-grade test matrix covering 22 browser-device combinations. Functional validation — not just visual — ensured forms, uploads, and payment flows worked identically everywhere. CSS risk analysis flagged 14 components using browser-specific features without fallbacks.',
    outcome: {
      label: 'Outcome',
      value: '0',
      description: 'Zero browser-specific defects reported post-launch',
      highlights: [
        'Full functional consistency across all 22 browser-device combinations',
        '14 CSS compatibility issues fixed before audit — all would have been flagged',
        'Regulatory compliance audit passed on first attempt',
        'Zero browser-specific defects reported post-launch'
      ],
    },
  },
  {
    id: 'e-commerce-platform',
    title: 'E-Commerce Platform —',
    highlightedText: ' Mobile conversion improved after fixing 23 hidden cross browser bugs',
    context:
      'Checkout conversion on mobile was 40% lower than desktop. Team assumed it was UX. It was bugs — touch targets too small on certain devices, payment form not rendering on Samsung Internet, address autocomplete failing on iOS Safari.',
    whatWeDid:
      'AI analysed the checkout funnel across mobile browser-device combinations weighted by transaction volume. Identified 23 functional and visual bugs specific to mobile browsers — 9 of them in the payment flow alone. Responsive breakpoint testing caught 6 additional layout issues on tablet viewports nobody tested.',
    outcome: {
      label: 'Outcome',
      value: '23',
      description: '23 mobile cross browser bugs identified and fixed',
      highlights: [
        '23 mobile cross browser bugs identified and fixed',
        '9 payment flow bugs resolved — including 3 that silently prevented checkout completion',
        'Mobile checkout conversion improved measurably in the following month',
        'Responsive breakpoint coverage: from ad hoc to 100% of defined breakpoints'


      ],
    },
  },
];
