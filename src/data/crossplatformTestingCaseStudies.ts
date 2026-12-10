import type { CaseStudy } from '@/components/FunctionalTesting/CaseStudiesSection/types';
import { Cross } from 'lucide-react';

export const crossplatformTestingCaseStudies: CaseStudy[] = [
  {
    id: 'saas-platform',
    title: 'FinTech App — ',
    highlightedText: 'Feature parity gap closed across iOS, Android, and web',
    context:
      `iOS was the primary platform. Android was "supposed to work the same." It didn't. 14 features behaved differently on Android — 5 of them in the transaction flow. Web had its own set of inconsistencies. User complaints were platform-specific and hard to triage.`,
    whatWeDid:
      'AI mapped 280+ features across all three platforms. Parity validation flagged 31 behavioural differences. Prioritised the 14 that affected core flows — transactions, account management, and KYC. Engineers investigated platform-specific root causes — Android intent handling, iOS background refresh, web session persistence.',
    outcome: {
      label: 'Outcome',
      value: '58%',
      description: 'Platform-specific support tickets dropped 58%',
      highlights: [
        '31 platform parity gaps identified — 14 in core flows',
        'Feature parity across iOS, Android, and web achieved within two release cycles',
        'Platform-specific support tickets dropped 58%',
        'Cross platform regression testing now runs every release'
      ],
    },
  },
  {
    id: 'saas-platform',
    title: 'SaaS Platform — ',
    highlightedText: 'Data sync bugs eliminated across web and mobile',
    context:
    `Users editing records on mobile found their changes missing on web — and vice versa. Sync issues generated 20+ support tickets per month. Team couldn't reproduce them consistently.`,
    whatWeDid:
      'AI mapped all cross platform data flows — create, update, delete operations across web, iOS, and Android. Generated test scenarios for sync timing, conflict resolution, and offline-to-online transitions. Targeted the specific operations where sync failures clustered: multi-field edits, rapid successive saves, and large file attachments.',
    outcome: {
      label: 'Outcome',
      value: '20+ tickets/month',
      description: '20+ tickets/month → under 2/month',
      highlights: [
        'Data sync defects: 20+ tickets/month → under 2/month',
        'Sync consistency validated across all CRUD operations on all three platforms',
        'Offline-to-online sync edge cases covered — previously untested entirely'
      ],
    },
  },
  {
    id: 'e-commerce-platform',
    title: 'E-Commerce App — ',
    highlightedText: ' Android-specific bugs caught before peak season launch',
    context:
      `App performed well on iOS. Android had problems — slow rendering on mid-range devices, push notifications not delivering on Samsung and Xiaomi, payment flow timing out on Android WebView. Team discovered these during last year's peak season. Not again.`,
    whatWeDid:
      'AI analysed the install base — 62% Android, heavily weighted toward Samsung and Xiaomi mid-range devices. Built a device-prioritised test matrix. Functional validation covered the full purchase flow on the top 15 Android device-OS combinations by transaction volume. OS update impact analysis flagged 4 Android 14 API changes affecting notification delivery.',
    outcome: {
      label: 'Outcome',
      value: '19',
      description: '19 Android-specific bugs caught and fixed',
      highlights: [
        "19 Android-specific bugs caught and fixed before peak season",
        "Push notification delivery validated across Samsung, Xiaomi, and Pixel — previously untested",
        "Payment flow worked consistently across all 15 priority Android combinations",
        "Zero platform-specific incidents during peak season"



      ],
    },
  },
];
