export default function Projects() {
  const projects = [
    {
      title: "Next.js Portfolio",
      description: "A personal portfolio built with Next.js 15 and Tailwind CSS.",
      link: "https://vercel.com/",
    },
    {
      title: "E-Commerce Store",
      description: "Full-stack online store with Next.js, Stripe, and MongoDB.",
      link: "#",
    },
    {
      title: "React Dashboard",
      description: "Modern admin dashboard using React, TypeScript, and Recharts.",
      link: "#",
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-semibold text-blue-600 mb-6 text-center">My Projects</h1>
      <div className="grid md:grid-cols-3 sm:grid-cols-1 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="p-6 bg-white shadow-lg rounded-2xl hover:shadow-2xl transition"
          >
            <h2 className="text-2xl font-bold text-blue-600 mb-2">{project.title}</h2>
            <p className="text-gray-700 mb-4">{project.description}</p>
            <a
              href={project.link}
              target="_blank"
              className="text-blue-500 hover:underline"
              rel="noopener noreferrer"
            >
              View Project →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
