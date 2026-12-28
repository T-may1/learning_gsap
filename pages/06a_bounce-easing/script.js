import gsap from 'gsap';

gsap.to('.box', {
  y: 410,
  duration: 1.4,
  ease: 'bounce.out'
})

gsap.to('.box', {
  boxShadow: '0 10px 50px rgba(29, 209, 161, 0.6)',
  repeat: -1,
  yoyo: true,
  duration: 2,
  ease: 'sine.inOut',
  delay: 2.5
})
