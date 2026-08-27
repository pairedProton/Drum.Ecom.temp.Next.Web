"use client";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import Link from "next/link";
import { useState, useEffect } from "react";
import { Loader2, ArrowLeft, Clock, Tag } from "lucide-react";

export default function BlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/commons/blogs.json")
      .then(res => res.json())
      .then(data => {
        setBlogs(data);
      })
      .catch(err => console.error("Failed to load blogs", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="min-h-screen bg-[#FDF8E6]">
      <Header />

      {/* Hero Banner */}
      <section className="bg-brown pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Link href="/" className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white/70 hover:bg-white/10 transition-colors">
              <ArrowLeft size={18} />
            </Link>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white font-grandstander">
              Our Blog
            </h1>
          </div>
          <p className="text-white/70 text-lg md:text-xl max-w-2xl">
            Insights, stories, and knowledge about natural food, quality, and conscious living.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="animate-spin text-[#F26B3A]" size={48} />
          </div>
        ) : (
          <>
            {/* Featured (first blog) */}
            {blogs.length > 0 && (
              <Link href={`/blogs/${blogs[0].id}`} className="block mb-16 group">
                <div className="relative rounded-3xl overflow-hidden shadow-xl">
                  <div className="aspect-[21/9] relative">
                    <img 
                      src={blogs[0].coverImage} 
                      alt={blogs[0].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="bg-[#F26B3A] text-white text-xs font-bold px-3 py-1 rounded-full uppercase">{blogs[0].category}</span>
                      <span className="text-white/70 text-sm flex items-center gap-1">
                        <Clock size={14} />
                        {blogs[0].readTime}
                      </span>
                    </div>
                    <h2 className="text-2xl md:text-4xl font-bold text-white font-grandstander mb-3 group-hover:text-yellow transition-colors">
                      {blogs[0].title}
                    </h2>
                    <p className="text-white/70 text-sm md:text-base max-w-2xl line-clamp-2">
                      {blogs[0].excerpt}
                    </p>
                  </div>
                </div>
              </Link>
            )}

            {/* Remaining blogs grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogs.slice(1).map((blog) => (
                <Link href={`/blogs/${blog.id}`} key={blog.id} className="group">
                  <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
                    {/* Image */}
                    <div className="aspect-[16/10] overflow-hidden relative">
                      <img 
                        src={blog.coverImage} 
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-[#F26B3A] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase">{blog.category}</span>
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-3 mb-3 text-brown/50 text-xs">
                        <span className="flex items-center gap-1">
                          <Clock size={12} />
                          {blog.readTime}
                        </span>
                        <span>{new Date(blog.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                      </div>
                      <h3 className="font-bold text-brown text-lg mb-3 group-hover:text-[#F26B3A] transition-colors leading-snug line-clamp-2">
                        {blog.title}
                      </h3>
                      <p className="text-brown/60 text-sm leading-relaxed line-clamp-3 mb-4 flex-1">
                        {blog.excerpt}
                      </p>
                      <span className="text-[#F26B3A] font-bold text-sm group-hover:underline">
                        Read More →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </section>

      <Footer />
    </main>
  );
}
