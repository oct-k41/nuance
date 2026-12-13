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


// 太陽の光を取得する

const sunlight = document.querySelector('.sunlight');


// マウスに合わせて光を動かす

window.addEventListener('mousemove', function (e) {

  // マウスの位置を割合にする

  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;


  // 光の位置を変更する

  sunlight.style.left = (30 + x * 40) + '%';
  sunlight.style.top = (30 + y * 40) + '%';

});