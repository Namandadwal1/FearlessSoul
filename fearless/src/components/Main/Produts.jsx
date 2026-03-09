import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);
function Produts() {
  const imageRef = useRef(null);

  const handleEnter = (e) => {
      const img = e.currentTarget.querySelector("img");

    gsap.to(img, {
      scale: 1.3,
      duration: 0.03,
      ease: "power1.inOut",
    });
  };
  const handleLeave = (e) => {
      const img = e.currentTarget.querySelector("img");

    gsap.to(img, {
      scale: 1,
      duration: 0.03,
      ease: "power1.inOut",
    });
  };
  return (
    <div className="h- py-26">
      <div>
        <h1 className="font-[font5] text-center uppercase text-[5vw]">
          Our Collection
        </h1>
      </div>
      z
        <div className="listOfProdcts flex flex-wrap items-center justify-start  gap-5 px-20">
        {/* products */}
        <div className="product-card group relative flex flex-col items-center bg-zinc-900 rounded-2xl p-6 lg:w-[20vw] transition-all duration-300">
          {/* Image Container: Fixed height (h-48) ensures it doesn't get too big */}
          <div
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            className="image-wrapper mb-6 w-full h-48 bg-white rounded-xl shadow-xl border border-zinc-800 flex items-center justify-center overflow-visible"
          >
            <img
              ref={imageRef}
              className="h-54 pb-5  w-auto object- transition-transform duration-500 group-hover:scale-110"
              src="/images/shirt!!.png"
              alt="Trendy T-shirt"
            />
          </div>

          {/* Details: Standard flow */}
          <div className="details w-full space-y-2">
            <div className="flex justify-between items-start">
              <h2 className="text-white text-lg font-bold">Trendy T-shirt</h2>
              <span className="text-zinc-500 text-xs font-medium bg-zinc-800 px-2 py-1 rounded">
                New
              </span>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed">
              Premium minimalist design.
            </p>

            <h3 className="text-white font-semibold mt-2">Price ₹2,300</h3>
          </div>
        </div>
        <div className="product-card group relative flex flex-col items-center bg-zinc-900 rounded-2xl p-6 lg:w-[20vw] transition-all duration-300">
          {/* Image Container: Fixed height (h-48) ensures it doesn't get too big */}
          <div
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            className="image-wrapper mb-6 w-full h-48 bg-white rounded-xl shadow-xl border border-zinc-800 flex items-center justify-center overflow-visible"
          >
            <img
              ref={imageRef}
              className="h-54 pb-5  w-auto object- transition-transform duration-500 group-hover:scale-110"
              src="/images/product/1.png"
              alt="Trendy T-shirt"
            />
          </div>

          {/* Details: Standard flow */}
          <div className="details w-full space-y-2">
            <div className="flex justify-between items-start">
              <h2 className="text-white text-lg font-bold">Trendy T-shirt</h2>
              <span className="text-zinc-500 text-xs font-medium bg-zinc-800 px-2 py-1 rounded">
                New
              </span>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed">
              Premium minimalist design.
            </p>

            <h3 className="text-white font-semibold mt-2">Price ₹2,300</h3>
          </div>
        </div>
        <div className="product-card group relative flex flex-col items-center bg-zinc-900 rounded-2xl p-6 lg:w-[20vw] transition-all duration-300">
          {/* Image Container: Fixed height (h-48) ensures it doesn't get too big */}
          <div
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            className="image-wrapper mb-6 w-full h-48 bg-white rounded-xl shadow-xl border border-zinc-800 flex items-center justify-center overflow-visible"
          >
            <img
              ref={imageRef}
              className="h-54 pb-5  w-auto object- transition-transform duration-500 group-hover:scale-110"
              src="/images/product/2.png"
              alt="Trendy T-shirt"
            />
          </div>

          {/* Details: Standard flow */}
          <div className="details w-full space-y-2">
            <div className="flex justify-between items-start">
              <h2 className="text-white text-lg font-bold">Trendy T-shirt</h2>
              <span className="text-zinc-500 text-xs font-medium bg-zinc-800 px-2 py-1 rounded">
                New
              </span>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed">
              Premium minimalist design.
            </p>

            <h3 className="text-white font-semibold mt-2">Price ₹2,300</h3>
          </div>
        </div>
        <div className="product-card group relative flex flex-col items-center bg-zinc-900 rounded-2xl p-6 lg:w-[20vw] transition-all duration-300">
          {/* Image Container: Fixed height (h-48) ensures it doesn't get too big */}
          <div
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            className="image-wrapper mb-6 w-full h-48 bg-white rounded-xl shadow-xl border border-zinc-800 flex items-center justify-center overflow-visible"
          >
            <img
              ref={imageRef}
              className="h-54 pb-5  w-auto object- transition-transform duration-500 group-hover:scale-110"
              src="/images/product/3.png"
              alt="Trendy T-shirt"
            />
          </div>

          {/* Details: Standard flow */}
          <div className="details w-full space-y-2">
            <div className="flex justify-between items-start">
              <h2 className="text-white text-lg font-bold">Trendy T-shirt</h2>
              <span className="text-zinc-500 text-xs font-medium bg-zinc-800 px-2 py-1 rounded">
                New
              </span>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed">
              Premium minimalist design.
            </p>

            <h3 className="text-white font-semibold mt-2">Price ₹2,300</h3>
          </div>
        </div>
        <div className="product-card group relative flex flex-col items-center bg-zinc-900 rounded-2xl p-6 lg:w-[20vw] transition-all duration-300">
          {/* Image Container: Fixed height (h-48) ensures it doesn't get too big */}
          <div
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            className="image-wrapper mb-6 w-full h-48 bg-white rounded-xl shadow-xl border border-zinc-800 flex items-center justify-center overflow-visible"
          >
            <img
              ref={imageRef}
              className="h-54 pb-5  w-auto object- transition-transform duration-500 group-hover:scale-110"
              src="/images/product/4.png"
              alt="Trendy T-shirt"
            />
          </div>

          {/* Details: Standard flow */}
          <div className="details w-full space-y-2">
            <div className="flex justify-between items-start">
              <h2 className="text-white text-lg font-bold">Trendy T-shirt</h2>
              <span className="text-zinc-500 text-xs font-medium bg-zinc-800 px-2 py-1 rounded">
                New
              </span>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed">
              Premium minimalist design.
            </p>

            <h3 className="text-white font-semibold mt-2">Price ₹2,300</h3>
          </div>
        </div>
        <div className="product-card group relative flex flex-col items-center bg-zinc-900 rounded-2xl p-6 lg:w-[20vw] transition-all duration-300">
          {/* Image Container: Fixed height (h-48) ensures it doesn't get too big */}
          <div
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            className="image-wrapper mb-6 w-full h-48 bg-white rounded-xl shadow-xl border border-zinc-800 flex items-center justify-center overflow-visible"
          >
            <img
              ref={imageRef}
              className="h-54 pb-5  w-auto object- transition-transform duration-500 group-hover:scale-110"
              src="/images/shirt!!.png"
              alt="Trendy T-shirt"
            />
          </div>

          {/* Details: Standard flow */}
          <div className="details w-full space-y-2">
            <div className="flex justify-between items-start">
              <h2 className="text-white text-lg font-bold">Trendy T-shirt</h2>
              <span className="text-zinc-500 text-xs font-medium bg-zinc-800 px-2 py-1 rounded">
                New
              </span>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed">
              Premium minimalist design.
            </p>

            <h3 className="text-white font-semibold mt-2">Price ₹2,300</h3>
          </div>
        </div>
        <div className="product-card group relative flex flex-col items-center bg-zinc-900 rounded-2xl p-6 lg:w-[20vw] transition-all duration-300">
          {/* Image Container: Fixed height (h-48) ensures it doesn't get too big */}
          <div
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            className="image-wrapper mb-6 w-full h-48 bg-white rounded-xl shadow-xl border border-zinc-800 flex items-center justify-center overflow-visible"
          >
            <img
              ref={imageRef}
              className="h-54 pb-5  w-auto object- transition-transform duration-500 group-hover:scale-110"
              src="/images/shirt2.png"
              alt="Trendy T-shirt"
            />
          </div>

          {/* Details: Standard flow */}
          <div className="details w-full space-y-2">
            <div className="flex justify-between items-start">
              <h2 className="text-white text-lg font-bold">Trendy T-shirt</h2>
              <span className="text-zinc-500 text-xs font-medium bg-zinc-800 px-2 py-1 rounded">
                New
              </span>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed">
              Premium minimalist design.
            </p>

            <h3 className="text-white font-semibold mt-2">Price ₹2,300</h3>
          </div>
        </div>
        
        
      </div>
      
    </div>
  );
}

export default Produts;
