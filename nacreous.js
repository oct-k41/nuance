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
let time = 0;


// マウスの位置
let mouseX = 0.5;
let mouseY = 0.5;


// 雲の位置と大きさ
const clouds = [

  { x: 0.44, y: 0.28, w: 0.62, h: 0.085 },
  { x: 0.56, y: 0.35, w: 0.68, h: 0.095 },
  { x: 0.48, y: 0.42, w: 0.58, h: 0.075 },
  { x: 0.35, y: 0.32, w: 0.45, h: 0.060 },
  { x: 0.62, y: 0.46, w: 0.50, h: 0.065 }

];


// Canvasを画面サイズに合わせる
function resize() {

  width = window.innerWidth;
  height = window.innerHeight;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

window.addEventListener('resize', resize);

resize();


// マウスの位置を取得する
window.addEventListener('mousemove', function (e) {

  mouseX = e.clientX / width;
  mouseY = e.clientY / height;

});



// 雲を描く
function drawClouds() {

  // 光を重ねるモード
  ctx.globalCompositeOperation = 'screen';


  // マウスの位置による色の変化
  const angle =
    (mouseX - 0.5) * 4.5 +
    (mouseY - 0.5) * 2.5;


  // 5つの雲を描く
  for (let i = 0; i < clouds.length; i++) {

    const cloud = clouds[i];


    // 雲の中心位置
    const x = width * cloud.x
      + Math.sin(time * 0.25 + i) * 25
      + (mouseX - 0.5) * 40;

    const y = height * cloud.y
      + Math.cos(time * 0.2 + i) * 10
      + (mouseY - 0.5) * 20;


    // 雲の大きさ
    const cloudW = width * cloud.w;
    const cloudH = height * cloud.h;


    // 14層の光を重ねる
    for (let j = 0; j < 14; j++) {

      const t = j / 14;


      // 光の位置
      const offsetX =
        Math.sin(t * Math.PI * 2 + time * 0.5 + i)
        * cloudW * 0.08;

      const offsetY =
        (t - 0.5) * cloudH * 1.4;


      // 光の横幅と高さ
      const rx =
        cloudW * (0.35 + Math.sin(t * Math.PI) * 0.35);

      const ry =
        cloudH * (0.22 + Math.sin(t * Math.PI) * 0.28);


      // 光の色相
      const hue =
        (290 + t * 240 + angle * 45 + time * 12 + i * 35)
        % 360;


      // 光の透明度
      const alpha =
        Math.sin(t * Math.PI) * 0.16;


      // 光のグラデーション
      const grad = ctx.createRadialGradient(
        x + offsetX,
        y + offsetY,
        2,
        x + offsetX,
        y + offsetY,
        rx
      );


      grad.addColorStop(
        0,
        `hsla(${hue}, 85%, 78%, ${alpha * 1.35})`
      );

      grad.addColorStop(
        0.55,
        `hsla(${(hue + 35) % 360}, 80%, 72%, ${alpha * 0.65})`
      );

      grad.addColorStop(
        1,
        `hsla(${hue}, 80%, 70%, 0)`
      );


      // 現在の描画設定を保存
      ctx.save();


      // 光の位置を移動
      ctx.translate(x + offsetX, y + offsetY);


      // 円を横長に変形
      ctx.scale(1, ry / rx);


      // 光を描く
      ctx.fillStyle = grad;

      ctx.beginPath();

      ctx.arc(0, 0, rx, 0, Math.PI * 2);

      ctx.fill();


      // 描画設定を元に戻す
      ctx.restore();

    }

  }

  // 通常の描画モードに戻す
  ctx.globalCompositeOperation = 'source-over';

}



// アニメーション
function animate() {

  // 時間を進める
  time += 0.016;


  // 前の絵を消す
  ctx.clearRect(0, 0, width, height);


  // 雲を描く
  drawClouds();


  // アニメーションを繰り返す
  requestAnimationFrame(animate);

}


// アニメーション開始
animate();