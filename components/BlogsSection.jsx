import BlogsAnimation from "./BlogsAnimation";
import Link from "next/link";
import { Leaf, ShieldCheck, Droplets, Heart } from "lucide-react";

const blogs = [
  {
    id: "organic-vs-natural-vs-chemical-free",
    title: "ORGANIC VS NATURAL VS CHEMICAL-FREE",
    description: "Walk into any supermarket and you'll find confusing labels. Here's what they actually mean.",
    icon: <Leaf size={36} className="text-[#FCE979]" strokeWidth={1.5} />,
  },
  {
    id: "farm-to-kitchen-food-quality",
    title: "FARM TO KITCHEN: FOOD QUALITY",
    description: "How Taurus ensures every product meets high standards — from source to your shelf.",
    icon: <ShieldCheck size={36} className="text-[#FCE979]" strokeWidth={1.5} />,
  },
  {
    id: "understanding-cold-pressed-oils",
    title: "UNDERSTANDING COLD-PRESSED OILS",
    description: "What they are, how they're made, and why they matter for your modern kitchen.",
    icon: <Droplets size={36} className="text-[#FCE979]" strokeWidth={1.5} />,
  },
  {
    id: "why-taurus-is-more-than-a-brand",
    title: "WHY TAURUS IS MORE THAN A BRAND",
    description: "Good choices for you, the community, and the planet. Discover our values.",
    icon: <Heart size={36} className="text-[#FCE979]" strokeWidth={1.5} />,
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
          <Link href="/blogs" id="blogs-link" className="font-medium text-[#2C2C2C]/70 hover:text-[#2C2C2C] transition-colors mb-2">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogs.map(blog => (
            <div key={blog.id} className="blog-card bg-[#64422D] rounded-2xl p-4 md:p-6 flex flex-col sm:flex-row gap-6 hover:shadow-xl transition-shadow border border-white/5">
              <div className="w-full sm:w-32 h-48 sm:h-32 rounded-xl overflow-hidden shrink-0 bg-white/10 flex items-center justify-center">
                {blog.icon}
              </div>
              <div className="flex flex-col justify-center py-2 flex-1">
                <h3 className="text-[#FCE979] font-bold text-sm sm:text-base mb-2 uppercase tracking-wide">
                  {blog.title}
                </h3>
                <p className="text-white/90 text-sm leading-relaxed mb-4">
                  {blog.description}
                </p>
                <Link href={`/blogs/${blog.id}`} className="text-[#FCE979] text-sm font-medium flex items-center gap-2 hover:gap-3 transition-all w-fit mt-auto">
                  Learn More <span className="text-lg leading-none">&rarr;</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
