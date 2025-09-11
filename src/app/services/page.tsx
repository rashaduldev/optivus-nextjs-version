import ServicesSection, { getServices } from "@/components/ServicesSection";

export default async function ServicesPage() {
  const services = await getServices();

  return (
    <main>
      <ServicesSection services={services} />
    </main>
  );
}
