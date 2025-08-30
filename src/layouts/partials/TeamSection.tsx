import React from 'react';
import PageHeader from '../components/PageHeader';
import Team from '@/components/Team';
interface TeamSectionProps {
  id?: string;
}
export default function TeamSection({ id }: TeamSectionProps){
   return (
        <section className="section-sm pt-10">
        <div className="container" data-aos="fade-up" data-aos-duration="1000">
              <header>
            <PageHeader
              title="Meet our team"
              description="Revolutionizing the Tech Landscape with AI-Driven Solutions That Power Innovation and Scale Beyond Limits."
              skewtext="Team"
              skewBg="bg-secondary"
              textColor="text-text-dark"
              alignment="center"
            />
          </header>
          <div className="mt-10 md:mt-18" id="home-page">
            <Team id={id} />
          </div>
        </div>
      </section>
   );
};