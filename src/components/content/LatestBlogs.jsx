import LatestBlogCard from "./LatestBlogCard";

export default function LatestBlogs({blogsList}) {
  return (
    <section class="p-5" id="app">
      <h1 class="font-medium text-black text-2xl sm:text-4xl text-center my-5">Latest Courses</h1>
      {/* Card Grid */}
      <div class=" grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-12">
        {blogsList.map((blog, index) => (
          <LatestBlogCard 
            key={index}
            blog={{
              name: blog.name,
              description: blog.description,
              category: blog.category,
              image: blog.image || "https://dummyimage.com/400x300"
            }} />
        ))}
      </div>
    </section>
  );
}