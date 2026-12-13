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


// Canvasの準備
const canvas = document.getElementById('scene-canvas');
const ctx = canvas.getContext('2d');

let width;
let height;



// 霜を描く
function drawFrost() {

  // 普通に色を塗るモード
  ctx.globalCompositeOperation = 'source-over';


  // 霜のグラデーション
  const frost = ctx.createLinearGradient(0, 0, 0, height);

  frost.addColorStop(0, 'rgba(226, 236, 244, 0.94)');
  frost.addColorStop(1, 'rgba(205, 220, 232, 0.96)');

  ctx.fillStyle = frost;

  ctx.fillRect(0, 0, width, height);


  // 霜の粒子の色
  ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';


  // 1800個の霜の粒子を描く
  for (let i = 0; i < 1800; i++) {

    const x = Math.random() * width;
    const y = Math.random() * height;
    const r = Math.random() * 2.2;

    ctx.beginPath();

    ctx.arc(x, y, r, 0, Math.PI * 2);

    ctx.fill();

  }

}



// Canvasを画面サイズに合わせる
function resize() {

  width = canvas.clientWidth;
  height = canvas.clientHeight;

  canvas.width = width;
  canvas.height = height;

  drawFrost();

}

window.addEventListener('resize', resize);

resize();



// 霜を拭き取る
function wipeFrost(x, y) {

  // 消しゴムモードにする
  ctx.globalCompositeOperation = 'destination-out';


  // 消しゴムの大きさ
  const radius = Math.min(width, height) * 0.1;


  // 消しゴムの境界をぼかす
  const eraser = ctx.createRadialGradient(
    x, y, radius * 0.1,
    x, y, radius
  );

  eraser.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
  eraser.addColorStop(1, 'rgba(0, 0, 0, 0)');

  ctx.fillStyle = eraser;


  // 円形に霜を消す
  ctx.beginPath();

  ctx.arc(x, y, radius, 0, Math.PI * 2);

  ctx.fill();


  // 普通に色を塗るモードに戻す
  ctx.globalCompositeOperation = 'source-over';

}



// マウスで霜を拭き取る
canvas.addEventListener('mousemove', function (e) {

  wipeFrost(e.offsetX, e.offsetY);

});



// スマートフォンで霜を拭き取る
canvas.addEventListener('touchmove', function (e) {

  if (e.touches[0]) {

    const rect = canvas.getBoundingClientRect();

    const x = e.touches[0].clientX - rect.left;
    const y = e.touches[0].clientY - rect.top;

    wipeFrost(x, y);

  }

}, { passive: true });



// 霜を少しずつ戻す
function animate() {

  ctx.fillStyle = 'rgba(222, 234, 244, 0.004)';

  ctx.fillRect(0, 0, width, height);


  // アニメーションを繰り返す
  requestAnimationFrame(animate);

}


// アニメーション開始
animate();