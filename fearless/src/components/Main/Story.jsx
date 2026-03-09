import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/all";
import { SplitText } from "gsap/all";

gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(SplitText);

function Story() {
  const paraRef = useRef(null);
  const h1Ref = useRef(null);
  const h2Ref = useRef(null);
  const h3Ref = useRef(null);
  const h4Ref = useRef(null);
  useGSAP(() => {
    let split = new SplitText(paraRef.current, {
      type: "lines",
    });
    let h1split = new SplitText(h1Ref.current,{
      type:"words"
    })
    let h2split = new SplitText(h2Ref.current,{
      type:"words"
    })
    let h3split = new SplitText(h3Ref.current,{
      type:"words"
    })
    let h4split = new SplitText(h4Ref.current,{
      type:"words"
    })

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
    // animation for the headings
    gsap.fromTo(h1split.words,{
      y:200,

    },{
      y:0,
      scrollTrigger:{
        trigger:h1Ref.current,
        start:"top 70%",
        end:"top 45%",
        scrub:true
      }
    })
    gsap.fromTo(h2split.words,{
      y:200,

    },{
      y:0,
      scrollTrigger:{
        trigger:h2Ref.current,
        start:"top 60%",
        end:"top 35%",
        scrub:true
      }
    })
    gsap.fromTo(h3split.words,{
      y:200,

    },{
      y:0,
      scrollTrigger:{
        trigger:h3Ref.current,
        start:"top 50%",
        end:"top 25%",
        scrub:true
      }
    })
    gsap.fromTo(h4split.words,{
      y:200,

    },{
      y:0,
      scrollTrigger:{
        trigger:h4Ref.current,
        start:"top 40%",
        end:"top 20%",
        scrub:true
      }
    })
  });
  return (
    <div className="flex flex-col items-center relative   justify-center">
      <p
        ref={paraRef}
        className="font-[font6] sticky top-0 h-screen flex items-center justify-center w-1/2 text-center text-[2vw]"
      >
        Every great brand begins with a vision. Ours started with the belief
        that clothing should express confidence and individuality. Each piece we
        create blends modern design with comfort and quality, so you can wear
        not just fashion, but a statement.
      </p>
      <div className="h-screen   w-full">
        <div className="h-full w-full   relative bg-red-600 rounded-t-4xl">
          <div className="flex items-center justify-between text-black font-[font5] px-10 py-10">
            <div className="leftsideDetails flex flex-col gap-5">
              <h1 ref={h1Ref}  className="text-[7vw] leading-[7vw] overflow-hidden text-center bg-black rounded-full text-red-600 px-8">
                Meet With{" "}
              </h1>
              <h2 ref={h2Ref} className="text-[7vw] overflow-hidden leading-[7vw] text-center bg-black rounded-full text-red-600 ">
                Owner{" "}
              </h2>
            </div>
            <div className="righsideDetails flex gap-5 flex-col ">
              <h3 ref={h3Ref} className="text-center text-[7vw] overflow-hidden leading-[7vw] bg-black rounded-full text-red-600 px-8">
                Naman{" "}
              </h3>
              <h4 ref={h4Ref} className="text-center text-[7vw] overflow-hidden leading-[7vw] bg-black rounded-full text-red-600 px-8">
                Dadwal{" "}
              </h4>
            </div>
          </div>
          <img
            className=" bottom-0 left-1/2 z-10 -translate-x-1/2 absolute"
            src="/images/Nannu.png"
            alt=""
          />
        </div>
      </div>
    </div>
  );
}

export default Story;
