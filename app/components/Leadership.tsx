import Image from "next/image";

const leaders = [
  {
    name: "Rohit Kaushik",
    qualification: "MBA (ACM, NICMAR-Pune), B.E. (Civil Engg., Karunya University)",
    image: "/rohit-kaushik.jpg" 
  },
  {
    name: "Anup Pritam Soren",
    qualification: "M.Tech. (ID&M, IIT-KGP), B.E. (Civil Engg., Karunya University)",
    image: "/anup-soren.jpg"
  },
  {
    name: "Titus Ninan",
    qualification: "B.E. (Civil Engg., Karunya University)",
    image: "/titus-ninan.jpg"
  }
];

export default function Leadership() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-jodart-orange uppercase mb-3">Our Team</h2>
          <h3 className="text-4xl font-extrabold text-jodart-blue">Leadership</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {leaders.map((leader, index) => (
            <div key={index} className="text-center group">
              <div className="w-48 h-48 mx-auto mb-6 overflow-hidden rounded-full border-4 border-gray-100 shadow-lg group-hover:border-jodart-orange transition-all duration-300">
                {/* Ensure you have these images in your public folder */}
                <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">
                  Photo
                </div>
              </div>
              <h4 className="text-2xl font-bold text-jodart-blue mb-2">{leader.name}</h4>
              <p className="text-jodart-orange font-medium text-sm px-4">{leader.qualification}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}