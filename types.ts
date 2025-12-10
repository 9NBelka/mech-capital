import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: string;
  label: string;
  description?: string;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}