import Image from "next/image";

const teamMembers = [
  { id: 1, name: "Floyd Miles", role: "Web Designer", image: "/images/team/team-1.avif" },
  { id: 2, name: "Leslie Alexander", role: "UI/UX Designer", image: "/images/team/team-2.avif" },
  { id: 3, name: "Jenny Wilson", role: "Frontend Developer", image: "/images/team/team-3.avif" },
  { id: 4, name: "Cameron Williamson", role: "Backend Developer", image: "/images/team/team-4.avif" },
  { id: 5, name: "Kristin Watson", role: "Project Manager", image: "/images/team/team-1.avif" },
  { id: 6, name: "Robert Fox", role: "QA Engineer", image: "/images/team/team-2.avif" },
  { id: 7, name: "Esther Howard", role: "Marketing Lead", image: "/images/team/team-3.avif" },
  { id: 8, name: "Devon Lane", role: "Business Analyst", image: "/images/team/team-4.avif" },
];

const TeamSection = () => {

  return (
    <div 
      className="w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6" 
      data-aos="fade-up" 
      data-aos-duration="1000"
    >
      {teamMembers.map((member) => (
        <div
          key={member.id}
          className="relative flex-1 w-full xl:max-w-75.5 h-100 rounded-3xl overflow-hidden bg-text-light team-card group"
        >
          {/* Image with 100% same hover conditions */}
          <div className="absolute inset-0 -z-10">
            <Image
              src={member.image}
              alt={member.name}
              fill
              className="object-cover xl:grayscale xl:group-hover:grayscale-0 transition-all duration-500"
            />
          </div>

          {/* Hover Border Overlay */}
          <div className="absolute inset-0 z-10 rounded-3xl pointer-events-none transition-all duration-500 border-4 xl:border-transparent xl:group-hover:border-white"></div>

          {/* Bottom Gradient Overlay (Exact match to your style) */}
          <div
            className="absolute inset-x-0 bottom-0 z-20 p-6"
            style={{
              height: "154px",
              background: "linear-gradient(0deg, rgb(41, 48, 57) 19.31%, rgba(35, 41, 48, 0) 100%)",
            }}
          ></div>

          {/* Text Content */}
          <div className="absolute inset-x-0 bottom-0 z-30 p-6 text-left">
            <h5 className="text-white text-xl font-semibold leading-tight">
              {member.name}
            </h5>
            <p className="text-sm text-white/70 mt-1">
              {member.role}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TeamSection;