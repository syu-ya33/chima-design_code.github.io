/* ============================================================
 * ui-kit.js
 * 各ブロックは完全に独立しています。
 * 他サイトで使うときは、使いたいブロックだけをコピーしてください。
 * 新しいスクリプトは一番下に新しいブロックとして追加するだけでOKです。
 * ============================================================ */


/* ============================================================
 * [1] ループボタン  (.js-loop-btn)
 * 必要なもの: CSS側の .is-hover / .is-out のアニメーション
 * ============================================================ */
(function() {
  const initButton = () => {
    const buttons = document.querySelectorAll('.js-loop-btn');
    buttons.forEach(button => {
      // 重複登録防止
      if (button.dataset.initialized) return;
      button.dataset.initialized = "true";

      // マウスが乗った時
      button.addEventListener('mouseenter', () => {
        button.classList.remove('is-out');
        button.classList.add('is-hover');
      });

      // マウスが外れた時（あなたの図の動きを発動）
      button.addEventListener('mouseleave', () => {
        button.classList.remove('is-hover');
        button.classList.add('is-out');
      });
    });
  };

  // 画面読み込み時と、StudioのDOM変更時に実行
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initButton);
  } else {
    initButton();
  }
})();


/* ============================================================
 * [2] マグネットボタン  (.magnet-btn)
 * 必要なもの: GSAP（このブロックより先に読み込むこと）
 * ============================================================ */
(function() {
  const buttons = document.querySelectorAll(".magnet-btn");
  const magnetDistance = 10; // px 単位で距離を設定

  buttons.forEach(btn => {
    const strength = 0.5; // 吸い寄せの強さを調整（0.1〜1の範囲で調整可能）

    btn.addEventListener("mousemove", e => {
      const rect = btn.getBoundingClientRect();
      const btnCenterX = rect.left + rect.width / 2;
      const btnCenterY = rect.top + rect.height / 2;

      const deltaX = (e.clientX - btnCenterX) * strength;
      const deltaY = (e.clientY - btnCenterY) * strength;

      gsap.to(btn, {
        x: deltaX,
        y: deltaY,
        duration: 0.25,
        ease: "power3.out"
      });
    });

    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        scale: 1,
      //   duration: 0.6, // 間隔
      // ease: "elastic.out(0.6, 0.3)"  // 弾性の強さ,減衰率
        duration: 0.5,  // 戻る時間は短めでテンポ良く
      ease: "power2.out",
      keyframes: [
        { x: 6, y: 6, duration: 0.08 }, 
        { x: -5, y: -5, duration: 0.08 },
        { x: 3, y: 3, duration: 0.06 },
        { x: 0, y: 0, duration: 0.06 }
      ]
      });
    });
  });
})();


/* ============================================================
 * [3] 今後ここに追加
 * (function() {
 *   ...新しいスクリプト...
 * })();
 * ============================================================ */

 (function() {
  const btn = document.querySelector('.btn-b');

    btn.addEventListener('click', function(e) {
      // ripple要素を作成
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      btn.appendChild(ripple);

      // クリック位置をボタン内に合わせる
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';

      // アニメーション
      gsap.fromTo(ripple, 
        {scale: 0, opacity: 0.8}, 
        {scale: 8, opacity: 0, duration: 1.2, ease: "expo.out",
         onComplete: () => ripple.remove()}
      );
    });
  })();

(function() {
  const btnWrappers = document.querySelectorAll('.btn-wrapper');

  btnWrappers.forEach(btnWrapper => {
    const btnText = btnWrapper.querySelector('.btn-text');

    let isAnimating = false;

    // ホバー時
    btnWrapper.addEventListener('mouseenter', () => {
      if (isAnimating) return;
      isAnimating = true;

      const tl = gsap.timeline({
        onComplete: () => {
          isAnimating = false;
        }
      });
  // 1. 上へスライドアウト
      tl.to(btnText, {
        y: "-100%",
        duration: 0.3,
        ease: "power1.in"
      })
        // 2. y位置を下にリセット
      .set(btnText, { y: "100%" })
      // 3. 下から戻ってくる
      .to(btnText, {
        y: "0%",
        duration: 0.3,
        ease: "power1.out"
      });
    });
    
    // ホバー外した時
    btnWrapper.addEventListener('mouseleave', () => {
      if (isAnimating) return;
      isAnimating = true;

      const tl = gsap.timeline({
        onComplete: () => {
          isAnimating = false;
        }
      });

      // ホバー時の逆アニメーション
      tl.to(btnText, {
        y: "100%",
        duration: 0.3,
        ease: "power1.in"
      })
      .set(btnText, { y: "-100%" })
      .to(btnText, {
        y: "0%",
        duration: 0.3,
        ease: "power1.out"
      });
    });
  });

})();