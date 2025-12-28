import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface BlogPostData {
  id: string;
  title: string;
  content: string;
  date: string;
  readTime: string;
  category: string;
  author: string;
  image: string;
}

const blogPostsData: Record<string, BlogPostData> = {
  "1": {
    id: "1",
    title: "Building Scalable React Applications with TypeScript",
    content: `
      <p>When building large-scale React applications, TypeScript becomes an invaluable tool for maintaining code quality and developer productivity. In this comprehensive guide, we'll explore best practices for structuring your React applications with TypeScript.</p>
      
      <h2>Why TypeScript?</h2>
      <p>TypeScript adds static type checking to JavaScript, catching errors at compile time rather than runtime. This leads to more robust applications and better developer experience with enhanced IDE support.</p>
      
      <h2>Project Structure</h2>
      <p>A well-organized project structure is crucial for scalability. Here's a recommended approach:</p>
      <ul>
        <li><strong>components/</strong> - Reusable UI components</li>
        <li><strong>pages/</strong> - Route-level components</li>
        <li><strong>hooks/</strong> - Custom React hooks</li>
        <li><strong>utils/</strong> - Utility functions</li>
        <li><strong>types/</strong> - TypeScript type definitions</li>
        <li><strong>services/</strong> - API and external service integrations</li>
      </ul>
      
      <h2>Type-Safe Components</h2>
      <p>Always define prop types for your components. This provides documentation and catches prop-related errors early:</p>
      <pre><code>interface ButtonProps {
  variant: 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  onClick?: () => void;
}</code></pre>
      
      <h2>Conclusion</h2>
      <p>TypeScript is an essential tool for building maintainable React applications. By following these best practices, you'll create more robust and scalable applications that are easier to maintain and extend.</p>
    `,
    date: "Dec 15, 2024",
    readTime: "8 min read",
    category: "React",
    author: "John Doe",
    image: "⚛️",
  },
  "2": {
    id: "2",
    title: "Mastering Tailwind CSS: Advanced Techniques",
    content: `
      <p>Tailwind CSS has revolutionized the way we write CSS. In this article, we'll explore advanced techniques that will take your Tailwind skills to the next level.</p>
      
      <h2>Custom Plugins</h2>
      <p>Tailwind's plugin system allows you to extend the framework with your own utilities and components. Here's how to create a custom plugin:</p>
      
      <h2>Dynamic Theming</h2>
      <p>CSS custom properties (variables) combined with Tailwind allow for powerful theming capabilities. You can create light and dark modes, or even user-customizable themes.</p>
      
      <h2>Production Optimization</h2>
      <p>Tailwind's JIT (Just-In-Time) compiler generates only the CSS you actually use, resulting in smaller bundle sizes. Combined with proper purging configuration, your CSS can be incredibly lean.</p>
      
      <h2>Component Patterns</h2>
      <p>Learn how to create reusable component patterns using @apply and custom utilities while maintaining the benefits of utility-first CSS.</p>
    `,
    date: "Dec 10, 2024",
    readTime: "6 min read",
    category: "CSS",
    author: "John Doe",
    image: "🎨",
  },
  "3": {
    id: "3",
    title: "Introduction to Server Components in Next.js 14",
    content: `
      <p>React Server Components represent a paradigm shift in how we build React applications. Next.js 14 makes it easier than ever to leverage these powerful features.</p>
      
      <h2>What are Server Components?</h2>
      <p>Server Components render on the server and send HTML to the client, reducing the JavaScript bundle size and improving initial page load performance.</p>
      
      <h2>When to Use Server Components</h2>
      <p>Server Components are ideal for:</p>
      <ul>
        <li>Data fetching</li>
        <li>Accessing backend resources directly</li>
        <li>Keeping sensitive information on the server</li>
        <li>Large dependencies that don't need to be sent to the client</li>
      </ul>
      
      <h2>Mixing Server and Client Components</h2>
      <p>Learn how to effectively combine Server and Client Components to build performant, interactive applications.</p>
    `,
    date: "Dec 5, 2024",
    readTime: "10 min read",
    category: "Next.js",
    author: "John Doe",
    image: "🚀",
  },
};

const BlogPost = () => {
  const { id } = useParams<{ id: string }>();
  const post = id ? blogPostsData[id] : null;

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-6 py-32 text-center">
          <h1 className="text-4xl font-display font-bold mb-4">Post Not Found</h1>
          <p className="text-muted-foreground mb-8">The blog post you're looking for doesn't exist.</p>
          <Button variant="gradient" asChild>
            <Link to="/#blog">Back to Blog</Link>
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <article className="pt-32 pb-24">
        <div className="container mx-auto px-6">
          {/* Back Button */}
          <Link
            to="/#blog"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft size={18} />
            Back to Blog
          </Link>

          {/* Header */}
          <header className="max-w-3xl mx-auto text-center mb-12">
            <span className="inline-block px-4 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium mb-6">
              {post.category}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-6">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-6 text-muted-foreground">
              <span className="flex items-center gap-2">
                <User size={16} />
                {post.author}
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={16} />
                {post.date}
              </span>
              <span className="flex items-center gap-2">
                <Clock size={16} />
                {post.readTime}
              </span>
            </div>
          </header>

          {/* Featured Image */}
          <div className="max-w-4xl mx-auto mb-12">
            <div className="h-64 sm:h-80 lg:h-96 bg-gradient-to-br from-secondary to-muted rounded-xl flex items-center justify-center">
              <span className="text-9xl">{post.image}</span>
            </div>
          </div>

          {/* Content */}
          <div className="max-w-3xl mx-auto">
            <div
              className="prose prose-invert prose-lg max-w-none
                prose-headings:font-display prose-headings:font-semibold
                prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
                prose-p:text-muted-foreground prose-p:leading-relaxed
                prose-ul:text-muted-foreground
                prose-li:my-1
                prose-pre:bg-secondary prose-pre:rounded-lg
                prose-code:text-primary prose-code:bg-secondary prose-code:px-1 prose-code:rounded
                prose-strong:text-foreground"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Share */}
            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Share this article</span>
                <Button variant="outline" size="sm">
                  <Share2 size={16} />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </div>
      </article>
      <Footer />
    </div>
  );
};

export default BlogPost;
