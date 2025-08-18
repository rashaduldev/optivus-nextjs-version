'use client';

import Image from 'next/image';
import React from 'react';

interface IndustryCard {
  title: string;
  description: string;
  icon: string;
  alt: string;
}

const industries: IndustryCard[] = [
  {
    title: 'Healthcare Industry',
    description:
      'AI diagnostics, patient management, and predictive health analytics.',
    icon: '/images/health-care.svg',
    alt: 'Healthcare Icon',
  },
  {
    title: 'Retail Business',
    description:
      'Smart logistics, supply chain automation, and real-time inventory.',
    icon: '/images/retail.svg',
    alt: 'Retail Icon',
  },
  {
    title: 'Education Industry',
    description:
      'Personalized learning tools, adaptive assessments, and virtual tutoring.',
    icon: '/images/education.svg',
    alt: 'Education Icon',
  },
  {
    title: 'Finance Management',
    description:
      'Renewable energy grids, emission monitoring, and sustainable resources.',
    icon: '/images/finance.svg',
    alt: 'Finance Icon',
  },
];

const Industry: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {industries.map((industry, index) => (
        <article
          key={index}
          className="rounded-4xl flex flex-col gap-6 border border-border p-8 shadow-md bg-tertiary"
        >
          <div>
            <Image
            width={100}
            height={100}
              src={industry.icon}
              alt={industry.alt}
              className="w-[3.125vw] h-[3.125vw]"
            />
          </div>
          <div className="flex flex-col gap-4">
            <h5>{industry.title}</h5>
            <span className="md:max-w-sm md:mx-auto text-default">
              {industry.description}
            </span>
          </div>
        </article>
      ))}
    </div>
  );
};

export default Industry;
