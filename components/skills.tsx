export default function Skills() {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["English", "Urdu", "Punjabi"],
      bgColor: "bg-gradient-to-br from-blue-500 to-blue-600",
      skillBg: "bg-blue-100 text-blue-800",
      titleColor: "text-white",
    },
    {
      title: "Programming Languages",
      skills: ["C++", "JavaScript", "PHP", "Python"],
      bgColor: "bg-gradient-to-br from-emerald-500 to-emerald-600",
      skillBg: "bg-emerald-100 text-emerald-800",
      titleColor: "text-white",
    },
    {
      title: "Web Technologies & Frameworks",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "REST APIs", "Node.js", "Express.js"],
      bgColor: "bg-gradient-to-br from-purple-500 to-purple-600",
      skillBg: "bg-purple-100 text-purple-800",
      titleColor: "text-white",
    },
    {
      title: "Mobile App Development",
      skills: ["React Native", "App Development", "Cross-Platform Development"],
      bgColor: "bg-gradient-to-br from-orange-500 to-orange-600",
      skillBg: "bg-orange-100 text-orange-800",
      titleColor: "text-white",
    },
    {
      title: "Backend & Database",
      skills: ["PHP", "Node.js", "MySQL", "Database Design", "CRUD Operations"],
      bgColor: "bg-gradient-to-br from-indigo-500 to-indigo-600",
      skillBg: "bg-indigo-100 text-indigo-800",
      titleColor: "text-white",
    },
    {
      title: "AI/ML Concepts",
      skills: ["Machine Learning", "Data Preprocessing", "Supervised Learning", "TensorFlow", "Scikit-Learn"],
      bgColor: "bg-gradient-to-br from-violet-500 to-violet-600",
      skillBg: "bg-violet-100 text-violet-800",
      titleColor: "text-white",
    },
    {
      title: "Core Concepts",
      skills: ["OOP", "Data Structures", "System Design", "Algorithms"],
      bgColor: "bg-gradient-to-br from-cyan-500 to-cyan-600",
      skillBg: "bg-cyan-100 text-cyan-800",
      titleColor: "text-white",
    },
    {
      title: "Tools & Technologies",
      skills: ["Git", "GitHub", "VS Code", "MS Office", "JWT Authentication", "Vercel", "Railway", "MATLAB"],
      bgColor: "bg-gradient-to-br from-amber-500 to-amber-600",
      skillBg: "bg-amber-100 text-amber-800",
      titleColor: "text-white",
    },

    {
      title: "Soft Skills",
      skills: [
        "Problem Solving",
        "Strong Communication Skills",
        "Time Management and Organization",
        "Adaptability",
        "Client Relationship Management",
        "Fluent in Technical & Non-Technical Discussions",
      ],
      bgColor: "bg-gradient-to-br from-pink-500 to-pink-600",
      skillBg: "bg-pink-100 text-pink-800",
      titleColor: "text-white",
    },
  ]

  return (
    <section id="skills" className="py-12 sm:py-16 md:py-20 bg-slate-50 dark:bg-slate-900">
      <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tighter mb-3 md:mb-4">My Skills</h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            I've worked with a variety of languages, technologies and tools throughout my journey. Here's a snapshot of my skill expertise.
          </p>
        </div>

        <div className="grid gap-4 sm:gap-6 md:gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className={`${category.bgColor} p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105`}
            >
              <h3 className={`text-xl font-semibold mb-4 ${category.titleColor}`}>{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3 py-1 ${category.skillBg} rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-shadow duration-200`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
