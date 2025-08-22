import React,{useEffect} from 'react';
import Lenis from "lenis";
import './index.css';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from "gsap/all";

const App = () => {
  gsap.registerPlugin(ScrollTrigger);


  useEffect(() => {
   const lenis = new Lenis();

   lenis.on("scroll", (e) => {
     console.log(e);
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    } 

    requestAnimationFrame(raf);
  });

  useGSAP (() => {
    document.querySelectorAll(".elem").forEach(elem => {
  let image = elem.querySelector("img")
  let tl = gsap.timeline()

  let xTransform = gsap.utils.random(-100,100);

  tl 
    .set(image,{
      transformOrigin: `${xTransform < 0 ? 0: "100%"}`,
  },"start")
  .to(image, {
    scale: 0,
    ease: "none",
    scrollTrigger: {
      trigger: image,
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  },"start")
  .to(elem, {
    xPercent: xTransform,
    ease: "Power4.easeInOut",
    scrollTrigger: {
      trigger: image,
      start: "top bottom",
      end: "bottom top",
      scrub: true
    }
  })
})
  });
   

  return (
     <div className="w-full   bg-zinc-900 ">
        <div className="grid grid-cols-8 grid-rows-12 gap-2 overflow-hidden">
            <div className="elem col-span-1 row-span-1" style={{ "--r": 1, "--c": 3 }}>
                <img src="data:image/jpeg;base64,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"
                    alt="image"/>
            </div>
            <div className="elem col-span-1 row-span-1" style={{ "--r": 1, "--c": 5 }}>
                <img src="data:image/jpeg;base64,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"
                    alt="image"/>
            </div>
            <div className="elem col-span-1 row-span-1" style={{ "--r": 2, "--c": 7 }}>
                <img src="https://images.unsplash.com/photo-1485463598028-44d6c47bf23f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTEwfHxnaXJsJTIwYmVhdXRpZnVsfGVufDB8fDB8fHww"
                    alt="image 3"/>
            </div>
            <div className="elem col-span-1 row-span-1" style={{ "--r": 2, "--c": 3 }}>
                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2lybCUyMGJlYXV0aWZ1bHxlbnwwfHwwfHx8MA%3D%3D"
                    alt="image 4"/>
            </div>
            <div className="elem col-span-1 row-span-1" style={{ "--r": 3, "--c": 5 }}>
                <img src="https://images.unsplash.com/photo-1464863979621-258859e62245?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z2lybCUyMGJlYXV0aWZ1bHxlbnwwfHwwfHx8MA%3D%3D"
                    alt="image 5"/>
            </div>
            <div className="elem col-span-1 row-span-1" style={{ "--r": 3, "--c": 2 }}>
                <img src="https://images.unsplash.com/photo-1485178575877-1a13bf489dfe?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGdpcmwlMjBiZWF1dGlmdWx8ZW58MHx8MHx8fDA%3D"
                    alt="image 6"/>
            </div>
            <div className="elem col-span-1 row-span-1" style={{ "--r": 4, "--c": 1 }}>
                <img src="https://images.unsplash.com/photo-1503104834685-7205e8607eb9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjJ8fGdpcmwlMjBiZWF1dGlmdWx8ZW58MHx8MHx8fDA%3D"
                    alt="image 7"/>
            </div>
            <div className="elem col-span-1 row-span-1" style={{ "--r": 4, "--c": 6 }}>
                <img src="https://images.unsplash.com/photo-1612061279301-c1bd3a484fcf?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjR8fGdpcmwlMjBiZWF1dGlmdWx8ZW58MHx8MHx8fDA%3D"
                    alt="image 8"/>
            </div>
            <div className="elem col-span-1 row-span-1" style={{ "--r": 5, "--c": 2 }}>
                <img src="https://images.unsplash.com/photo-1508906717407-36744fdad653?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTE2fHxnaXJsJTIwYmVhdXRpZnVsfGVufDB8fDB8fHww"
                 alt="image 9"/>
            </div>
            <div className="elem col-span-1 row-span-1" style={{ "--r": 5, "--c": 8 }}>
                <img src="https://images.unsplash.com/photo-1507019403270-cca502add9f8?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjZ8fGdpcmwlMjBiZWF1dGlmdWx8ZW58MHx8MHx8fDA%3D"
                    alt="image 10"/>
            </div>
            <div className="elem col-span-1 row-span-1" style={{ "--r": 6, "--c": 4 }}>
                <img src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fGdpcmwlMjBiZWF1dGlmdWx8ZW58MHx8MHx8fDA%3D"
                    alt="image 11"/>
            </div>
            <div className="elem col-span-1 row-span-1" style={{ "--r": 6, "--c": 5 }}>
                <img src="https://plus.unsplash.com/premium_photo-1668165257976-13771a2fea0e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fGdpcmwlMjBiZWF1dGlmdWx8ZW58MHx8MHx8fDA%3D"
                    alt="image 12"/>
            </div>
            <div className="elem col-span-1 row-span-1" style={{ "--r": 7, "--c": 1 }}>
                <img src="https://images.unsplash.com/photo-1641663757334-2a394bfbbdf2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDR8fGdpcmwlMjBiZWF1dGlmdWx8ZW58MHx8MHx8fDA%3D"
                    alt="image 13"/>
            </div>
            <div className="elem col-span-1 row-span-1" style={{ "--r": 7, "--c": 7 }}>
                <img src="https://images.unsplash.com/photo-1671973889217-117bc2ac8c71?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDh8fGdpcmwlMjBiZWF1dGlmdWx8ZW58MHx8MHx8fDA%3D"
                    alt="image 14"/>
            </div>
            <div className="elem col-span-1 row-span-1" style={{ "--r": 8, "--c": 3 }}>
                <img src="https://images.unsplash.com/photo-1677835500599-03e6b4c4f69f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTV8fGdpcmwlMjBiZWF1dGlmdWx8ZW58MHx8MHx8fDA%3D"
                    alt="image 15"/>
            </div>
            <div className="elem col-span-1 row-span-1" style={{ "--r": 8, "--c": 5 }}>
                <img src="https://images.unsplash.com/photo-1575186083127-03641b958f61?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjJ8fGdpcmwlMjBiZWF1dGlmdWx8ZW58MHx8MHx8fDA%3D"
                    alt="image 16"/>
            </div>
            <div className="elem col-span-1 row-span-1" style={{ "--r": 9, "--c": 8 }}>
                <img src="https://images.unsplash.com/photo-1496440737103-cd596325d314?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NjZ8fGdpcmwlMjBiZWF1dGlmdWx8ZW58MHx8MHx8fDA%3D"
                    alt="image 17"/>
            </div>
            <div className="elem col-span-1 row-span-1" style={{ "--r": 9, "--c": 2 }}>
                <img src="https://images.unsplash.com/photo-1541971297127-c4e6f05297da?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzR8fGdpcmwlMjBiZWF1dGlmdWx8ZW58MHx8MHx8fDA%3D"
                    alt="image 18"/>
            </div>
            <div className="elem col-span-1 row-span-1" style={{ "--r": 10, "--c": 6 }}>
                <img src="https://images.unsplash.com/photo-1524638431109-93d95c968f03?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzV8fGdpcmwlMjBiZWF1dGlmdWx8ZW58MHx8MHx8fDA%3D"
                    alt="image 19"/>
            </div>
            <div className="elem col-span-1 row-span-1" style={{ "--r": 10, "--c": 3 }}>
                <img src="https://images.unsplash.com/photo-1514315384763-ba401779410f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8ODN8fGdpcmwlMjBiZWF1dGlmdWx8ZW58MHx8MHx8fDA%3D"
                    alt="image 20"/>
            </div>
        </div>
        <div className="fixed top-0 font=['Helvetica_Now_Display'] left-0 w-full h-full flex flex-col items-center justify-center text-white">
            <h1 className="text-8xl uppercase mb-4">Thomas Vance <sup>&reg;</sup></h1>
            <h2 className="text-4xl">並外れたファッション</h2>
        </div>
        <div className="w-full h-screen bg-[#D1D1D1]  py-96 flex justify-center items-center mx-auto relative z-[999] text-center">
            <p className="text-5xl w-3/4 leading-[4.2rem] text-black font-regular text-left">
                <strong>Thomas Vance</strong> is a contemporary clothing brand dedicated to exceptional quality and timeless style. Each piece is crafted with attention to detail, blending modern aesthetics with classic influences. Discover fashion that stands out and feels uniquely yours, only at Thomas Vance®.
            </p>
        </div>
    </div>
  );
}

export default App;