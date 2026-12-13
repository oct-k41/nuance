// HTMLの要素を取得する

const wordItems = document.querySelectorAll('.word-item');
const guideText = document.getElementById('guide-text');


// すべてのWordに同じ処理を設定する

for (let i = 0; i < wordItems.length; i++) {

  const item = wordItems[i];


  // マウスが文字に乗ったとき

  item.addEventListener('mouseenter', function () {

    guideText.textContent = item.dataset.hint;

  });


  // マウスが文字から離れたとき

  item.addEventListener('mouseleave', function () {

    guideText.textContent = '↖︎ Word click';

  });


  // Wordをクリックしたとき

  item.addEventListener('click', function (e) {

    e.preventDefault();

    document.body.classList.add('is-leaving');


    // 0.5秒後にページを移動する

    setTimeout(function () {

      window.location.href = item.href;

    }, 500);

  });

}


// 前のページに戻ったとき

window.addEventListener('pageshow', function () {

  document.body.classList.remove('is-leaving');

  guideText.textContent = '↖︎ Word click';

});