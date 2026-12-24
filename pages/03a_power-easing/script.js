import gsap from 'gsap';


gsap.from('.card', {
  scale: 0.5,
  opacity: 0,
  duration: 1,
  ease: 'power3.inOut'
})

gsap.to('.btn', {
  y: -20,
  duration: 0.5,
  ease: 'power3.out'
})

gsap.from(".toast", {
  x: 300,
  duration: 1.2,
  ease: "power1.out"
});
