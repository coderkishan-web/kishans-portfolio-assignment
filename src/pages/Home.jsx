import BlogCard from "../components/BlogCard";
import { ExternalLink } from "lucide-react";

const Home = () => {
  const cards = [
    {
      title: "Get started",
      description:
        "Read our getting started guide to get the most out of your Capitalmind subscription.",
      link: "#",
    },
    {
      title: "Community",
      description:
        "Join the conversation on our exclusive community on Slack for Capitalmind Premium subscribers",
      link: "#",
    },
    {
      title: "Visit website",
      description:
        "Keep up with our latest content on our website",
      link: "#",
    },
  ];

  // blogs
  const blogs = [
    {
      date: "Apr 18, 2024",
      title: "CM Fixed Income: Exiting Banking & PSU to Add a New Gilt Fund",
      excerpt:
        "We are increasing the duration of our Fixed Income portfolio to reflect the current macro conditions. We want to take advantage of the current higher rates to further increase the duration of the Gilt funds we hold. Read more...",
      readLink: "#",
    },
    {
      date: "Apr 05, 2024",
      title: "Craftsman Automation: Poised for Growth Amid Temporary Headwinds",
      excerpt:
        "Unlock this post by trail. Craftsman Automation excels in making precise parts for cars and machines. Amidst temporary headwinds, looks resilient with a focus on growth and innovation...",
      readLink: "#",
    },
    {
      date: "Apr 03, 2024",
      title: "The Focused Way of Investing: Our Four-Quadrant Strategy and FY24 Review",
      excerpt:
        "FY24 brought us a 42% gain in our Capitalmind Focused portfolio, gently outperforming the Nifty’s 29%. It’s been a bit of a rollercoaster, especially these last few months, but that’s part of the equity investing. It’s like having a compass...",
      readLink: "#",
    },
    {
      date: "Mar 27, 2024",
      title: "A Small CAD for India, Yet Again",
      excerpt:
        "Yet again, India’s Current Account Deficit is a mere 10 bn in the quarter (Dec 2023), less than levels more than a decade back, and less than 2017-18 too. Why net of gold? It’s not really a current account import...",
      readLink: "#",
    },
  ];

  return (
    <div className="p-4 ">
      <h1 className="text-xl sm:text-2xl font-bold mb-4">Home</h1>

      {/* Cards Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6">
        {cards.map((card, index) => (
          <a
            key={index}
            href={card.link}
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 sm:p-5 border border-gray-200 rounded-2xl shadow-sm bg-white 
                       hover:border-green-400 hover:bg-green-50 hover:shadow-md 
                       transition-all duration-300 group flex flex-col"
          >
            <div className="flex items-center justify-between mb-2 sm:mb-3">
              <h3 className="font-semibold text-gray-900 text-base sm:text-lg group-hover:text-green-700 transition-colors">
                {card.title}
              </h3>
              <ExternalLink
                size={16}
                className="text-gray-400 group-hover:text-green-600 transition-colors"
              />
            </div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              {card.description}
            </p>
          </a>
        ))}
      </div>

      {/* Blogs Section */}
      <h2 className="text-lg sm:text-xl font-semibold mb-4">Latest Posts</h2>
      <section className="max-w-7xl md:mx-auto px-2 sm:px-4 py-4 sm:py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {blogs.map((b, i) => (
            <BlogCard key={i} {...b} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
