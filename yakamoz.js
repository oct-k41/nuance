document.addEventListener('DOMContentLoaded', function () {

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


  // 画面サイズと時間
  let width;
  let height;
  let time = 0;


  // マウスの位置
  let mouseX = 0.5;
  let mouseY = 0.5;


  // 波紋を保存する配列
  let ripples = [];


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



  // 波紋を作る
  function addRipple(x, y, radius, alpha) {

    ripples.push({
      x: x,
      y: y,
      radius: radius,
      alpha: alpha
    });

  }



  // マウスが動いたとき
  window.addEventListener('mousemove', function (e) {

    mouseX = e.clientX / width;
    mouseY = e.clientY / height;

    // 35%の確率で波紋を作る
    if (Math.random() < 0.35) {

      addRipple(e.clientX, e.clientY, 2, 0.75);

    }

  });



  // クリックしたとき
  window.addEventListener('click', function (e) {

    addRipple(e.clientX, e.clientY, 4, 0.9);

  });



  // 水面の光の粒を描く
  function drawLights() {

    // 光の粒の数
    const cols = 42;
    const rows = 26;


    for (let r = 0; r < rows; r++) {

      for (let c = 0; c < cols; c++) {

        // 光の基本位置
        const baseX = (c + 0.5) * width / cols;
        const baseY = (r + 0.5) * height / rows;


        // 光をゆっくり揺らす
        const x = baseX + Math.sin(time + r) * 10;
        const y = baseY + Math.cos(time * 0.8 + c) * 8;


        // マウスと光の距離
        const distance = Math.hypot(
          x - mouseX * width,
          y - mouseY * height
        );


        // マウスに近いほど明るくする
        const focus = Math.max(0, 1 - distance / 260);


        // 光を明滅させる
        const twinkle = Math.max(
          0,
          Math.sin(time * 2.2 + c * 1.7 + r * 2.3)
        );


        // 光の透明度と大きさ
        const alpha = (0.06 + focus * 0.65) * twinkle;
        const size = 1.2 + focus * 2.2;


        // 光の粒を描く
        if (alpha > 0.02) {

          ctx.fillStyle = `rgba(175, 225, 245, ${alpha})`;

          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();

        }

      }

    }

  }



  // 波紋を描く
  function drawRipples() {

    for (let i = 0; i < ripples.length; i++) {

      const ripple = ripples[i];


      // 波紋を大きくする
      ripple.radius += 1.6;


      // 波紋を透明にする
      ripple.alpha *= 0.975;


      // 波紋の色と線の太さ
      ctx.strokeStyle =
        `rgba(185, 232, 250, ${ripple.alpha * 0.45})`;

      ctx.lineWidth = 1;


      // 楕円形の波紋を描く
      ctx.beginPath();

      ctx.ellipse(
        ripple.x,
        ripple.y,
        ripple.radius * 1.6,
        ripple.radius * 0.55,
        0,
        0,
        Math.PI * 2
      );

      ctx.stroke();


      // 透明になった波紋を削除する
      if (ripple.alpha <= 0.02) {

        ripples.splice(i, 1);

        i--;

      }

    }

  }



  // アニメーション
  function animate() {

    // 時間を進める
    time += 0.016;


    // 前の絵を消す
    ctx.clearRect(0, 0, width, height);


    // 光の粒を描く
    drawLights();


    // 波紋を描く
    drawRipples();


    // アニメーションを繰り返す
    requestAnimationFrame(animate);

  }


  // アニメーション開始
  animate();

});