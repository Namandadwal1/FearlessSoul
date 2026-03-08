import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import { ScrollTrigger } from "gsap/all";
import ArkSlider from "./ArkSlider";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(SplitText);
function Hero() {
  const textRef = useRef(null);
  const statue = useRef(null);
  const mountain = useRef(null);
  useGSAP(() => {
    const text = new SplitText(textRef.current, {
      type: "lines",
    });
    // animation on the text
    gsap.fromTo(
      text.lines,
      {
        y: 200,
      },
      { y: 0, duration: 0.8 },
    );
  //  animation on mountains
  gsap.fromTo(mountain.current,{
    scale:2,
  },{
    scale:1,
    duration:0.5,
    // ease:"power2.in"
  })
  });
  return (
    <div className="h-screen  bg-black">
      
      <div className=" container h-full relative relative">
        <div ref={textRef} className="text sticky top-0 overflow-hidden text-center pt-10 ">
        <h1 className="font-[font1] text-[15vw]  leading-[15vw]">
          Fearless Soul
        </h1>
      </div>
      <div>
        
      <ArkSlider/>
      </div>
        {/* <div ref={mountain} className="images flex absolute -bottom-26 h-[35vw] w-[] overflow-hidden">
          <img
            className="object-contain  h-full w-full "
            src="/images/mountains2.png"
            alt=""
          />
          <img
            className="object-contain  h-full w-full "
            src="/images/mountains2.png"
            alt=""
          />
        </div> */}
        {/* <div ref={statue} className="secondImage absolute bottom-0 h-[32vw] left-1/2 -translate-x-1/2 overflow-hidden">
          <img
            className="h-full w-full object-cover"
            src="/images/statue.png"
            alt=""
          />
        </div> */}
      </div>
    </div>
  );
}

export default Hero;
