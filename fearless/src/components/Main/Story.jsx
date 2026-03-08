import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { SplitText } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(SplitText);

function Story() {
  const paraRef = useRef(null);
  useGSAP(() => {
    let split = new SplitText(paraRef.current, {
      type: "lines",
    });

    gsap.fromTo(
      split.lines,
      {
        opacity: 0,
        filter: "blur(20px)",
      },
      {
        opacity: 1,
        filter: "blur(0px)",
        stagger: 0.09,
        duration: 1,
        scrollTrigger: {
          trigger: paraRef.current,
          start: "top 70%",
          end: "bottom 50%",
          scrub: true,
        },
      },
    );
  });
  return (
    <div className="flex items-center h-screen justify-center">
      <p ref={paraRef} className="font-[font6] w-1/2 text-center text-[2vw]">
        Every great brand begins with a vision. Ours started with the belief
        that clothing should express confidence and individuality. Each piece we
        create blends modern design with comfort and quality, so you can wear
        not just fashion, but a statement.
      </p>
    </div>
  );
}

export default Story;
