import gsap from 'gsap';

const play = document.querySelector(".play");
const pause = document.querySelector(".pause");
const resume = document.querySelector(".resume");
const restart = document.querySelector(".restart");
const reverse = document.querySelector(".reverse");
const repeat = document.querySelector(".repeat");
const kill = document.querySelector(".kill");
const yoyo = document.querySelector(".yoyo");

const animation = gsap.to('.box', {
  opacity: 1,
  rotation: 360,
  borderRadius: '50%',
  duration: 3,
  scale: 1.2,
  ease: 'power1.in'
})


play.addEventListener("click", () => {
  animation.play();
});
pause.addEventListener("click", () => {
  animation.pause();
});
resume.addEventListener("click", () => {
  animation.resume();

});
restart.addEventListener("click", () => {
  animation.restart();
});
reverse.addEventListener("click", () => {
  animation.reverse();
});
kill.addEventListener("click", () => {
  animation.kill();
});
yoyo.addEventListener("click", () => {
  animation.yoyo(true);
  yoyo.classList.toggle('is-active')
});

repeat.addEventListener("click", () => {
  animation.repeat(2);
  repeat.classList.toggle('is-active')
});

gsap.to('.yoyo.is-active', {
  boxShadow: '0 0 50px rgba(29, 209, 161, 0.6)',
  repeat: -1,
  yoyo: true,
  duration: 2
})
