export default function Hero({heroTitle, heroSubText, ctaText, ctaLink}) {
  return(
   <section class="p-5 rounded-3xl">
    <div class="h-120 md:h-[calc(100vh-106px)] flex flex-col bg-[url('https://images.unsplash.com/photo-1594145209745-1cca8d1d176e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-cover bg-center bg-no-repeat rounded-3xl">
      <div class="mt-auto w-2/3 md:max-w-lg ps-5 pb-5 md:ps-10 md:pb-10">
        <span class="block text-white">{heroTitle ||"Hero Title"}</span>
        <span class="block text-white text-xl md:text-3xl">{heroSubText ||"Hero Sub Text"}</span>
        <div class="mt-5">
          <a href={ctaLink||"CTA Link"} class="py-2 px-3 inline-flex items-center gap-x-2 text-sm font-medium rounded-xl bg-white border border-transparent text-black hover:bg-gray-100 focus:outline-hidden focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none">{ctaText||"CTA TEXT"}</a>
        </div>
      </div>
     </div>
   </section>
  )
}