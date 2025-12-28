import { Calendar, Clock, ArrowRight, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Building Scalable React Applications with TypeScript",
    excerpt: "Learn best practices for structuring large-scale React applications with TypeScript for better maintainability and developer experience.",
    date: "Dec 15, 2024",
    readTime: "8 min read",
    category: "React",
    image: "⚛️",
  },
  {
    id: "2",
    title: "Mastering Tailwind CSS: Advanced Techniques",
    excerpt: "Explore advanced Tailwind CSS techniques including custom plugins, dynamic theming, and optimizing for production.",
    date: "Dec 10, 2024",
    readTime: "6 min read",
    category: "CSS",
    image: "🎨",
  },
  {
    id: "3",
    title: "Introduction to Server Components in Next.js 14",
    excerpt: "A comprehensive guide to understanding and implementing React Server Components in your Next.js applications.",
    date: "Dec 5, 2024",
    readTime: "10 min read",
    category: "Next.js",
    image: "🚀",
  },
];

const Blog = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          {/* Back Button */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          {/* Header */}
          <div className="text-center mb-16">
            <span className="text-primary font-medium mb-4 block">Blog</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
              All{" "}
              <span className="gradient-text">Articles</span>
            </h1>
            <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full mb-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore my thoughts on web development, design patterns, and industry best practices.
            </p>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link
                key={post.id}
                to={`/blog/${post.id}`}
                className="glass-card rounded-xl overflow-hidden group hover:scale-[1.02] transition-all duration-300 block"
              >
                <div className="h-40 bg-gradient-to-br from-secondary to-muted flex items-center justify-center relative overflow-hidden">
                  <span className="text-5xl group-hover:scale-110 transition-transform duration-300">
                    {post.image}
                  </span>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-display font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>

                  <span className="text-primary text-sm font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                    Read More
                    <ArrowRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
