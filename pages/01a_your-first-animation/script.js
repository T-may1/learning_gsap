gsap.to('.card', {
  opacity: 1,
  scale: 1,
  duration: 3,
  onComplete: () => {
    gsap.to('.card', {
      y: -30,
      yoyo: true,
      repeat: -1,
      duration: 0.5,
      ease: 'power1.out'
    })
  }
})



//gsap.to('.circle, #sqaure, .triagle', {})

//gsap.to('.circle', {})
//gsap.to('#square', {})

//gsap.to('.card .title', {})
//gsap.to('.card description', {})
