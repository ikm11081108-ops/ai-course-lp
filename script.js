document.addEventListener("DOMContentLoaded", () => {
    /* ==========================================
       ファーストビューのフェードイン
       ========================================== */
    const hero = document.getElementById("hero");
    if (hero) {
        requestAnimationFrame(() => hero.classList.add("is-loaded"));
    }

    /* ==========================================
       ページ内リンクのスムーズスクロール
       （ヘッダーCTA・料金プラン・最後のCTAなど「#」から始まる
       　すべてのリンクに共通で適用する）
       ========================================== */
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach((link) => {
        link.addEventListener("click", (event) => {
            const targetId = link.getAttribute("href");
            const targetEl = document.querySelector(targetId);

            if (targetEl) {
                event.preventDefault();
                targetEl.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    /* ==========================================
       スクロールで要素をふわっと表示する
       （.reveal を付けた要素が画面内に入ったら
       　.is-visible を付与してフェードインさせる）
       ========================================== */
    const revealEls = document.querySelectorAll(".reveal");
    if (revealEls.length) {
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        revealEls.forEach((el) => revealObserver.observe(el));
    }

    /* ==========================================
       よくある質問（FAQ）のアコーディオン開閉
       ========================================== */
    const faqButtons = document.querySelectorAll(".faq-question");
    faqButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const item = button.closest(".faq-item");
            const answer = item.querySelector(".faq-answer");
            const isOpen = item.classList.contains("is-open");

            if (isOpen) {
                item.classList.remove("is-open");
                button.setAttribute("aria-expanded", "false");
                answer.style.maxHeight = null;
            } else {
                item.classList.add("is-open");
                button.setAttribute("aria-expanded", "true");
                answer.style.maxHeight = `${answer.scrollHeight}px`;
            }
        });
    });
});
