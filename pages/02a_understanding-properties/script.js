import gsap from 'gsap';

gsap.to('.box', {
  opacity: 1,
  rotation: 360,
  background: 'linear-gradient(135deg, #4f772d, #ecf39e)',
  borderRadius: '50%',
  scale: 1.25,
  duration: 2,
  ease: 'power1.inOut',
  repeat: -1,
  yoyo: true
  //repeatDelay:
  //paused: true,




})
