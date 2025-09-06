export default function LatestBlogCard({blog}) {
  return (
        <a href="#" class="group flex flex-col focus:outline-hidden">
        {/* Card Image */}
        <div class="aspect-w-16 aspect-h-12 overflow-hidden bg-gray-100 rounded-2xl dark:bg-neutral-800">
          <img src={blog.image||"https://dummyimage.com/400x300"} alt="" class="w-full group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out object-cover rounded-2xl" />
        </div>
        {/* Card Image */}


        <div class="pt-5">
        <h3 class="relative inline-block font-medium text-lg text-black before:absolute before:bottom-0.5 before:start-0 before:-z-1 before:w-full before:h-1 before:bg-blue-400 before:transition before:origin-left before:scale-x-0 group-hover:before:scale-x-100">{blog.name}</h3>
          <p class="mt-1 text-gray-600">{blog.description}</p>

          <div class="mt-3 flex flex-wrap gap-2 w-full">
            <span class="py-1.5 px-3 bg-white text-gray-600 border border-gray-200 text-xs sm:text-sm rounded-xl">{blog.category}</span>    
          </div>

        </div>
      </a>
  )
}