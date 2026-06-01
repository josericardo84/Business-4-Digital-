/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TargetSegment {
  id: string;
  title: string;
  icon: string;
  painPoints: string[];
  solution: string;
  metricLabel: string;
  metricValue: string;
  googleAdsKeywords: string[];
}

export interface CaseStudy {
  id: string;
  companyName: string;
  segment: string;
  scenarioBefore: string;
  opportunityIdentified: string;
  strategyAfter: string;
  metrics: {
    label: string;
    before: string;
    after: string;
  }[];
}

export interface DiagnosticItem {
  id: string;
  title: string;
  description: string;
  criticalPoints: string[];
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FormData {
  name: string;
  businessName: string;
  segment: string;
  city: string;
  monthlyRevenue: string;
  phone: string;
  urgency: string;
}
