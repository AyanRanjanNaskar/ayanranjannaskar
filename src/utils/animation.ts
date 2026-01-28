import gsap from "gsap";

export const animatePageIn = () => {
    const tl = gsap.timeline();

   tl.set(["#banner-1", "#banner-2", "#banner-3", "#banner-4", "#banner-5", "#banner-6", "#banner-7", "#banner-8", "#banner-9", "#banner-10", "#banner-11", "#banner-12", "#banner-13"], {
    yPercent: 0,
   }).to(["#banner-1", "#banner-2", "#banner-3", "#banner-4", "#banner-5", "#banner-6", "#banner-7", "#banner-8", "#banner-9", "#banner-10", "#banner-11", "#banner-12", "#banner-13"], {
    yPercent: 100,
    stagger: 0.2,
   })
}