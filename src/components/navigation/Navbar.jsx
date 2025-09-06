import { useState } from "react";

export default function Navbar({brandName, middleLinks, primaryLink, secondaryLink}) {
  let [loggedIn, setLoggedIn] = useState(false); // This can be replaced with actual authentication logic
  return (
  //  Header with sticky navigation bar
  <header class="sticky top-0 z-50 p-2 sm:p-5">
    <nav class="flex items-center justify-between p-3 sm:p-5 rounded-3xl bg-white shadow-md">
      <div class="brand flex items-center justify-between gap-x-4">
        
        <button id="mobile-menu-toggle" class="md:hidden focus:outline-none">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 5.25h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5m-16.5 4.5h16.5" />
          </svg>          
        </button>
       
         
        <div class="logo">
          <a href="./" class="text-2xl font-semibold">
            <span class="text-blue-400 font-bold">{brandName}</span>
          </a>
        </div>
        

      </div>

      <div id="menu-content" class="options hidden md:flex md:grow md:items-center md:justify-between">
        <div class="start">
        </div>
        <div class="center flex flex-col md:flex-row items-center">

          
          {middleLinks && middleLinks.map((link, index) => {
            return (
              <a href={link.href} key={index} class="block w-full py-3 md:p-5 text-center hover:text-blue-400 transition">
                {link.text}
              </a>
            )
          })}
        </div>

        <div class="end flex flex-col md:flex-row gap-y-2 md:gap-x-2 mt-4 md:mt-0">
          <a href={secondaryLink.href} class="py-2 px-3 text-center items-center gap-x-2 text-sm font-medium rounded-xl bg-white border border-gray-200 text-black hover:bg-gray-100 focus:outline-none focus:bg-gray-100 disabled:opacity-50 disabled:pointer-events-none transition">{secondaryLink.text}</a>
          <a href={primaryLink.href} class="py-2 px-3 text-center items-center gap-x-2 text-sm font-medium rounded-xl border border-transparent bg-blue-400 text-black hover:bg-blue-500 focus:outline-none focus:bg-blue-500 transition disabled:opacity-50 disabled:pointer-events-none">{primaryLink.text}</a>
        </div>
      </div>
    </nav>
  </header>
  
  )
}