/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PortfolioWebsite {
  id: string;
  name: string;
  type: string;
  imageUrl: string;
  description: string;
  beforeRate: string;
  afterRate: string;
  starFeature: string;
  visitorActionCode: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  businessType: string;
  rating: number;
  snippet: string;
  fullReview: string;
  date: string;
}

export interface InteractiveCalculationResult {
  currentInquiries: number;
  estimatedInquiries: number;
  extraInquiries: number;
  extraRevenue: number;
}
