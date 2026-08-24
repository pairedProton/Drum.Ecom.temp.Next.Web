import BlogsAnimation from "./BlogsAnimation";
import Image from "next/image";

const blogs = [
  {
    id: 1,
    title: "BENEFITS OF TULSI",
    description:
      "Explore why the 'Queen of Herbs' is central to our daily rituals.",
    image:
      "https://images.unsplash.com/photo-1665479754958-1a8bdc47cc0d?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    title: "HOW TO BOOST IMMUNITY NATURALLY",
    description:
      "Simple lifestyle shifts and herbal support for a stronger you.",
    image:
      "https://images.unsplash.com/photo-1665479754958-1a8bdc47cc0d?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    title: "BENEFITS OF TULSI",
    description:
      "Explore why the 'Queen of Herbs' is central to our daily rituals.",
    image:
      "https://images.unsplash.com/photo-1665479754958-1a8bdc47cc0d?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 4,
    title: "HOW TO BOOST IMMUNITY NATURALLY",
    description:
      "Simple lifestyle shifts and herbal support for a stronger you.",
    image:
      "https://images.unsplash.com/photo-1665479754958-1a8bdc47cc0d?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

export default function BlogsSection() {
  return (
    <section className="bg-background w-full pb-32 relative z-10">
      <BlogsAnimation />
      <div className="max-w-[1400px] mx-auto w-full px-4 md:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end w-full mb-10 gap-4">
          <h2 id="blogs-title" className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#2C2C2C]">
            Blogs
          </h2>
          <a href="#" id="blogs-link" className="font-medium text-[#2C2C2C]/70 hover:text-[#2C2C2C] transition-colors mb-2">
            View All
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogs.map(blog => (
            <div key={blog.id} className="blog-card bg-[#64422D] rounded-2xl p-4 md:p-6 flex flex-col sm:flex-row gap-6 hover:shadow-xl transition-shadow border border-white/5">
              <div className="w-full sm:w-32 h-48 sm:h-32 rounded-xl overflow-hidden shrink-0 bg-white/10 relative">
                <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex flex-col justify-center py-2 flex-1">
                <h3 className="text-[#FCE979] font-bold text-sm sm:text-base mb-2 uppercase tracking-wide">
                  {blog.title}
                </h3>
                <p className="text-white/90 text-sm leading-relaxed mb-4">
                  {blog.description}
                </p>
                <a href="#" className="text-[#FCE979] text-sm font-medium flex items-center gap-2 hover:gap-3 transition-all w-fit mt-auto">
                  Learn More <span className="text-lg leading-none">&rarr;</span>
                </a>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
