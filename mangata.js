// ページをふわっと表示する

requestAnimationFrame(function () {
  document.body.classList.add('is-loaded');
});


// ページ移動

const links = document.querySelectorAll('a[href$=".html"]');

for (let i = 0; i < links.length; i++) {

  links[i].addEventListener('click', function (e) {

    e.preventDefault();

    document.body.classList.add('is-leaving');

    setTimeout(function () {
      window.location.href = links[i].href;
    }, 550);

  });

}


// 前のページに戻ったとき

window.addEventListener('pageshow', function () {
  document.body.classList.remove('is-leaving');
});


// Canvasと月を取得する

const canvas = document.getElementById('scene-canvas');
const ctx = canvas.getContext('2d');
const moon = document.querySelector('.moon');


// 画面サイズと時間

let width;
let height;
let time = 0;


// マウスの横の位置

let mouseX = 0.5;


// Canvasを画面サイズに合わせる

function resize() {

  width = canvas.clientWidth;
  height = canvas.clientHeight;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

window.addEventListener('resize', resize);

resize();


// 月の位置を変える

function moveMoon(x) {

  mouseX = x / width;

  moon.style.left = (25 + mouseX * 50) + '%';

}


// マウスで月を動かす

window.addEventListener('mousemove', function (e) {

  moveMoon(e.clientX);

});


// スマートフォンで月を動かす

window.addEventListener('touchmove', function (e) {

  if (e.touches[0]) {
    moveMoon(e.touches[0].clientX);
  }

}, { passive: true });



// 水面に反射する月の光を描く

function drawReflection() {

  // 水平線の位置
  const horizon = height * 0.44;

  // 月の横の位置
  const moonX = width * (0.25 + mouseX * 0.5);


  // 95本の光を描く
  for (let i = 0; i < 95; i++) {

    // 奥から手前までの割合
    const t = i / 95;


    // 光の縦の位置
    const y = horizon + t * (height - horizon);


    // 光の基本の横幅
    const spread = 14 + t * 150;


    // 光を左右に揺らす
    const sway =
      Math.sin(time * 1.8 + i * 0.35)
      * (8 + t * 26);


    // マウスに合わせて光を動かす
    const move =
      (mouseX * width - moonX) * t * 0.35;


    // 光の横の位置
    const x = moonX + move + sway;


    // 光の横幅を伸び縮みさせる
    const w =
      spread * (0.45 + 0.55 *
      Math.sin(time * 2.4 + i * 0.7));


    // 光の透明度
    const alpha = (1 - t * 0.55) * 0.42;


    // 光の色
    ctx.fillStyle =
      `rgba(232, 240, 252, ${alpha})`;


    // 横長の光を描く
    ctx.fillRect(x - w / 2, y, w, 2.2);

  }

}



// アニメーション

function animate() {

  // 時間を進める
  time += 0.016;


  // 前の絵を消す
  ctx.clearRect(0, 0, width, height);


  // 水面の光を描く
  drawReflection();


  // アニメーションを繰り返す
  requestAnimationFrame(animate);

}


// アニメーション開始

animate();