// BlogCard.jsx
export default function BlogCard({ date, title, excerpt, readLink }) {
  return (
      
    <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition-shadow duration-300">
      {/* Date */}
      <p className="text-sm text-gray-500">{date}</p>

      {/* Title */}
      <h3 className="text-xl font-semibold mt-2 text-gray-800 hover:text-gray-900">
        {title}
      </h3>

      {/* Excerpt */}
      <p className="text-gray-600 mt-3 line-clamp-3">{excerpt}</p>

      {/* Read link */}
      <a
        href={readLink}
        className="text-green-600 font-medium mt-3 inline-block hover:underline"
      >
        Read full post →
      </a>
    </div>
   
  );
}
