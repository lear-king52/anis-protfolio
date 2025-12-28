import { Calendar, Clock, ArrowRight, Cpu, Server, Code, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: React.ReactNode;
  link: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Memory Management in Linux",
    excerpt: "An in-depth exploration of memory management in Linux, including allocation, paging, and how processes handle memory efficiently.",
    date: "Dec 20, 2025",
    readTime: "7 min read",
    category: "Linux",
    image: <Cpu size={50} className="text-primary" />, // Professional icon
    link: "https://www.linkedin.com/pulse/memory-management-linux-md-anis-odzmc/",
  },
  {
    id: "2",
    title: "Building a Simple TCP Server in Python",
    excerpt: "Learn how to implement a basic TCP server in Python, handle client connections, and understand socket programming fundamentals.",
    date: "Dec 18, 2025",
    readTime: "6 min read",
    category: "Python",
    image: <Server size={50} className="text-primary" />, // Professional icon
    link: "https://www.linkedin.com/pulse/building-simple-tcp-server-python-md-anis-cs9oc/",
  },
  {
    id: "3",
    title: "Introduction to Server Components in Next.js 14",
    excerpt: "A comprehensive guide to understanding and implementing React Server Components in your Next.js applications.",
    date: "Dec 5, 2024",
    readTime: "10 min read",
    category: "Next.js",
    image: <Rocket size={50} className="text-primary" />, // Existing icon
    link: "/blog/3",
  },
];

const BlogCard = ({ post }: { post: BlogPost }) => {
  return (
    <a
      href={post.link}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-card rounded-xl overflow-hidden group hover:scale-[1.02] transition-all duration-300 block"
    >
      <div className="h-40 bg-gradient-to-br from-secondary to-muted flex items-center justify-center relative overflow-hidden">
        {post.image}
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
    </a>
  );
};

const BlogSection = () => {
  return (
    <section id="blog" className="py-24 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-primary font-medium mb-4 block">Blog</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
            Latest <span className="gradient-text">Articles</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            I write about web development, Linux, Python, and my learning experiences as a CSE undergraduate. Here are some of my recent posts.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        <div className="text-center">
          <Button variant="outline" size="lg" asChild>
            <Link to="/blog">
              View All Posts
              <ArrowRight size={18} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
