"use client";
import Header from "../../../components/Header";
import Footer from "../../../components/Footer";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Loader2, ArrowLeft, Clock, Tag, Share2, ChevronLeft, ChevronRight } from "lucide-react";

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params.slug;
  
  const [blog, setBlog] = useState(null);
  const [allBlogs, setAllBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/commons/blogs.json")
      .then(res => res.json())
      .then(data => {
        setAllBlogs(data);
        const found = data.find(b => b.id === slug);
        setBlog(found || null);
      })
      .catch(err => console.error("Failed to load blog", err))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#FDF8E6]">
        <Header />
        <div className="flex justify-center items-center py-40">
          <Loader2 className="animate-spin text-[#F26B3A]" size={48} />
        </div>
        <Footer />
      </main>
    );
  }

  if (!blog) {
    return (
      <main className="min-h-screen bg-[#FDF8E6]">
        <Header />
        <div className="flex flex-col items-center justify-center py-40 text-center px-4">
          <h1 className="text-4xl font-bold text-brown font-grandstander mb-4">Blog Not Found</h1>
          <p className="text-brown/60 mb-8">The blog post you're looking for doesn't exist.</p>
          <Link href="/blogs" className="bg-brown text-white font-bold py-3 px-8 rounded-full hover:bg-brown/90 transition-colors">
            Back to Blogs
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  // Find previous and next blogs
  const currentIndex = allBlogs.findIndex(b => b.id === slug);
  const prevBlog = currentIndex > 0 ? allBlogs[currentIndex - 1] : null;
  const nextBlog = currentIndex < allBlogs.length - 1 ? allBlogs[currentIndex + 1] : null;

  return (
    <main className="min-h-screen bg-[#FDF8E6]">
      <Header />

      {/* Hero Cover Image */}
      <section className="relative pt-20">
        <div className="aspect-[21/9] w-full relative">
          <img 
            src={blog.coverImage} 
            alt={blog.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        </div>

        {/* Back button overlay */}
        <div className="absolute top-28 left-4 md:left-8">
          <Link href="/blogs" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors">
            <ArrowLeft size={18} />
          </Link>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <span className="bg-[#F26B3A] text-white text-xs font-bold px-3 py-1 rounded-full uppercase">{blog.category}</span>
              <span className="text-white/70 text-sm flex items-center gap-1">
                <Clock size={14} />
                {blog.readTime}
              </span>
              <span className="text-white/70 text-sm">
                {new Date(blog.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </div>
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white font-grandstander leading-tight">
              {blog.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <section className="max-w-4xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <article className="prose-custom">
          {blog.sections.map((section, idx) => {
            switch (section.type) {
              case "heading":
                return (
                  <h2 key={idx} className="text-2xl md:text-3xl font-bold text-brown font-grandstander mt-12 mb-6">
                    {section.content}
                  </h2>
                );
              case "paragraph":
                return (
                  <p key={idx} className="text-brown/80 text-base md:text-lg leading-relaxed mb-6">
                    {section.content}
                  </p>
                );
              case "image":
                return (
                  <div key={idx} className="my-8 rounded-2xl overflow-hidden shadow-lg">
                    <img 
                      src={section.src} 
                      alt={section.alt || blog.title}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                );
              case "callout":
                return (
                  <div key={idx} className="my-10 bg-brown/5 border-l-4 border-[#F26B3A] rounded-r-2xl p-6 md:p-8">
                    <p className="text-brown font-bold text-xl md:text-2xl font-grandstander italic">
                      {section.content}
                    </p>
                  </div>
                );
              default:
                return null;
            }
          })}
        </article>

        {/* Share & Tags */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-12 pt-8 border-t border-brown/10">
          <div className="flex items-center gap-2">
            <Tag size={16} className="text-brown/50" />
            <span className="bg-brown/5 text-brown/70 text-sm px-3 py-1 rounded-full">{blog.category}</span>
          </div>
          <button className="flex items-center gap-2 text-brown/60 hover:text-[#F26B3A] transition-colors text-sm font-medium">
            <Share2 size={16} />
            Share this article
          </button>
        </div>

        {/* Previous / Next Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {prevBlog ? (
            <Link href={`/blogs/${prevBlog.id}`} className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4">
              <div className="w-10 h-10 rounded-full border border-brown/20 flex items-center justify-center text-brown group-hover:bg-brown group-hover:text-white transition-colors shrink-0">
                <ChevronLeft size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-brown/50 text-xs uppercase tracking-wider mb-1">Previous</p>
                <p className="font-bold text-brown text-sm group-hover:text-[#F26B3A] transition-colors line-clamp-1">{prevBlog.title}</p>
              </div>
            </Link>
          ) : <div />}
          
          {nextBlog ? (
            <Link href={`/blogs/${nextBlog.id}`} className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow flex items-center gap-4 justify-end text-right">
              <div className="min-w-0">
                <p className="text-brown/50 text-xs uppercase tracking-wider mb-1">Next</p>
                <p className="font-bold text-brown text-sm group-hover:text-[#F26B3A] transition-colors line-clamp-1">{nextBlog.title}</p>
              </div>
              <div className="w-10 h-10 rounded-full border border-brown/20 flex items-center justify-center text-brown group-hover:bg-brown group-hover:text-white transition-colors shrink-0">
                <ChevronRight size={18} />
              </div>
            </Link>
          ) : <div />}
        </div>
      </section>

      {/* Related Blogs */}
      {allBlogs.filter(b => b.id !== blog.id).length > 0 && (
        <section className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <h2 className="text-3xl font-bold text-brown font-grandstander mb-10 text-center">More from Our Blog</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {allBlogs.filter(b => b.id !== blog.id).slice(0, 3).map((relatedBlog) => (
                <Link href={`/blogs/${relatedBlog.id}`} key={relatedBlog.id} className="group">
                  <div className="bg-[#FDF8E6] rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow h-full flex flex-col">
                    <div className="aspect-[16/10] overflow-hidden">
                      <img 
                        src={relatedBlog.coverImage} 
                        alt={relatedBlog.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 flex flex-col flex-1">
                      <span className="text-[#F26B3A] text-[10px] font-bold uppercase mb-2">{relatedBlog.category}</span>
                      <h3 className="font-bold text-brown text-base mb-2 group-hover:text-[#F26B3A] transition-colors line-clamp-2 leading-snug">{relatedBlog.title}</h3>
                      <p className="text-brown/50 text-xs flex items-center gap-1 mt-auto">
                        <Clock size={12} />
                        {relatedBlog.readTime}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
