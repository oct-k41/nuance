// ページのフェードイン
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
const stage = document.querySelector('.visual-stage');

let width;
let height;
let time = 0;

const dpr = Math.min(window.devicePixelRatio || 1, 2);


// マウスの位置
let mouseX = 0.5;
let mouseY = 0.45;

// マウスの移動量
let moveX = 0;
let moveY = 0;


// 風とモヤを保存する配列
let winds = [];
let fogs = [];


// 画面サイズの設定
function resize() {

  width = window.innerWidth;
  height = window.innerHeight;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);


  // 110本の風を作る
  for (let i = 0; i < 110; i++) {

    winds[i] = {
      x: Math.random() * width,
      y: Math.random() * height,
      length: 60 + Math.random() * 180,
      speed: 7 + Math.random() * 11,
      alpha: 0.15 + Math.random() * 0.4,
      wave: Math.random() * Math.PI * 2
    };

  }


  // 45個のモヤを作る
  for (let i = 0; i < 45; i++) {

    fogs[i] = {
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 90 + Math.random() * 150,
      alpha: 0.28 + Math.random() * 0.25,
      cleared: 0,
      speed: 0.2 + Math.random() * 0.4
    };

  }

}

window.addEventListener('resize', resize);

resize();


// マウスの位置と移動量を取得
function updateMouse(x, y) {

  const newX = x / width;
  const newY = y / height;

  moveX = newX - mouseX;
  moveY = newY - mouseY;

  mouseX = newX;
  mouseY = newY;

}


// マウス操作
window.addEventListener('mousemove', function (e) {

  updateMouse(e.clientX, e.clientY);

});


// スマートフォンの操作
window.addEventListener('touchmove', function (e) {

  if (e.touches[0]) {

    updateMouse(
      e.touches[0].clientX,
      e.touches[0].clientY
    );

  }

}, { passive: true });



// 背景色を変える
function changeBackground() {

  let total = 0;

  // モヤが晴れた量を合計
  for (let i = 0; i < fogs.length; i++) {
    total += fogs[i].cleared;
  }

  // モヤが晴れた割合
  const clear = total / fogs.length;

  // CSSの背景の透明度を変更
  stage.style.setProperty('--clear', clear);

}



// モヤを描く
function drawFog(windSpeed) {

  for (let i = 0; i < fogs.length; i++) {

    const fog = fogs[i];


    // マウスとモヤの距離
    const dx = fog.x - mouseX * width;
    const dy = fog.y - mouseY * height;

    const distance = Math.sqrt(dx * dx + dy * dy);


    // マウスがモヤに近づいたとき
    if (distance < 240) {

      const near = 1 - distance / 240;


      // モヤを薄くする
      fog.cleared += near * (0.04 + windSpeed * 0.06);

      if (fog.cleared > 1) {
        fog.cleared = 1;
      }


      // モヤを右に吹き飛ばす
      fog.x += near * (6 + windSpeed * 12);

    } else {

      // モヤを少しずつ元に戻す
      fog.cleared -= 0.0025;

      if (fog.cleared < 0) {
        fog.cleared = 0;
      }

      fog.x += fog.speed;

    }


    // 右端に出たら左側に戻す
    if (fog.x - fog.radius > width) {

      fog.x = -fog.radius;
      fog.y = Math.random() * height;

    }


    // モヤの透明度
    const alpha = fog.alpha * (1 - fog.cleared);


    // モヤのグラデーション
    if (alpha > 0.01) {

      const grad = ctx.createRadialGradient(
        fog.x, fog.y, 10,
        fog.x, fog.y, fog.radius
      );

      grad.addColorStop(
        0,
        `rgba(115, 126, 136, ${alpha})`
      );

      grad.addColorStop(
        0.6,
        `rgba(135, 146, 156, ${alpha * 0.5})`
      );

      grad.addColorStop(
        1,
        'rgba(135, 146, 156, 0)'
      );

      ctx.fillStyle = grad;

      ctx.beginPath();

      ctx.arc(
        fog.x,
        fog.y,
        fog.radius,
        0,
        Math.PI * 2
      );

      ctx.fill();

    }

  }

}



// 風を描く
function drawWind(windSpeed) {

  for (let i = 0; i < winds.length; i++) {

    const wind = winds[i];


    // 風を右に流す
    wind.x += wind.speed * (1 + windSpeed);


    // 風を上下に揺らす
    wind.y += Math.sin(time * 3 + wind.wave) * 1.8;


    // 右端に出たら左側に戻す
    if (wind.x - wind.length > width) {

      wind.x = -wind.length;
      wind.y = Math.random() * height;

    }


    // 風の透明度
    let alpha = wind.alpha * (0.8 + windSpeed * 0.4);

    if (alpha > 0.85) {
      alpha = 0.85;
    }


    // 風のグラデーション
    const grad = ctx.createLinearGradient(
      wind.x - wind.length,
      wind.y,
      wind.x,
      wind.y
    );

    grad.addColorStop(0, 'rgba(255, 255, 255, 0)');

    grad.addColorStop(
      0.5,
      `rgba(255, 255, 255, ${alpha})`
    );

    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');


    // 風の色と太さ
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1.6;


    // 風の曲線を描く
    ctx.beginPath();

    ctx.moveTo(
      wind.x - wind.length,
      wind.y
    );

    ctx.quadraticCurveTo(
      wind.x - wind.length * 0.5,
      wind.y + Math.sin(time * 4 + wind.wave) * 16,
      wind.x,
      wind.y
    );

    ctx.stroke();

  }

}



// アニメーション
function animate() {

  // 時間を進める
  time += 0.016;


  // 前の絵を消す
  ctx.clearRect(0, 0, width, height);


  // マウスの移動速度
  let windSpeed = Math.sqrt(
    moveX * moveX + moveY * moveY
  ) * 35;


  // 風の強さの上限
  if (windSpeed > 3.5) {
    windSpeed = 3.5;
  }


  // 背景色を変える
  changeBackground();


  // モヤを描く
  drawFog(windSpeed);


  // 風を描く
  drawWind(windSpeed);


  // 風の勢いを少しずつ弱める
  moveX *= 0.85;
  moveY *= 0.85;


  // アニメーションを繰り返す
  requestAnimationFrame(animate);

}


// アニメーション開始
animate();