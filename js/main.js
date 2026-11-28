// LUMIÈRE DENTAL & WHITENING OFFICE — LP Interactive Script

document.addEventListener('DOMContentLoaded', () => {
  // 1. スクロール進捗バー・ヘッダー影・トップへ戻るボタン
  const scrollProgress = document.getElementById('scrollProgress');
  const siteHeader = document.getElementById('siteHeader');
  const toTopBtn = document.getElementById('toTopBtn');

  const handleScroll = () => {
    const doc = document.documentElement;
    const maxScroll = doc.scrollHeight - doc.clientHeight;
    const ratio = maxScroll > 0 ? (doc.scrollTop / maxScroll) * 100 : 0;
    if (scrollProgress) scrollProgress.style.width = `${ratio}%`;
    if (siteHeader) siteHeader.classList.toggle('scrolled', doc.scrollTop > 16);
    if (toTopBtn) toTopBtn.classList.toggle('visible', doc.scrollTop > 600);
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (toTopBtn) {
    toTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 2. モバイルドロワーメニュー
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const closeDrawer = () => {
    if (!hamburgerBtn || !mobileDrawer) return;
    hamburgerBtn.classList.remove('open');
    mobileDrawer.classList.remove('open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (hamburgerBtn && mobileDrawer) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      hamburgerBtn.classList.toggle('open', isOpen);
      hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });
  }

  // 3. スクロールリビールアニメーション
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px 100px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // 4. Before / After ドラッグ比較スライダー
  const baContainer = document.getElementById('baContainer');
  const baRange = document.getElementById('baRange');
  if (baContainer && baRange) {
    const updatePosition = (value) => {
      baContainer.style.setProperty('--pos', `${value}%`);
    };
    baRange.addEventListener('input', (e) => updatePosition(e.target.value));
    updatePosition(baRange.value);
  }

  // 5. 症例詳細タブ切り替え
  const caseData = [
    {
      badge: '20代女性・デュアルホワイトニング 2ヶ月コース',
      title: 'シェードA3.5から透明感のあるBL3へ、6段階トーンアップ',
      summary:
        'コーヒーや紅茶による長年の着色と全体的な黄ばみでお悩みだった患者様。オフィスホワイトニング4回とホームホワイトニングを併用し、不自然な真っ白さではなく肌になじむ上質な白さを実現しました。',
      treatment: 'オフィスホワイトニング4回＋ホームホワイトニングセット＋アパタイトコート',
      duration: '約2ヶ月（通院4回）',
      price: '￥121,000（2ヶ月スタンダードコース）',
      risk: '施術中・施術後に一時的な知覚過敏（しみる症状）や歯肉の違和感が出る場合がありますが、通常数日で落ち着きます。効果の現れ方には個人差があります。',
      sliderPos: 50,
    },
    {
      badge: '30代女性・前歯部分マウスピース矯正＋デュアルホワイトニング',
      title: '前歯のねじれを整えながら、同時に透明感のある白い歯へ',
      summary:
        '笑った時に目立つ上の前歯2本の傾きと黄ばみを改善したいとご来院。透明アライナーで5ヶ月かけて歯列を整えながら、終盤にホームホワイトニングとオフィス照射を組み合わせました。',
      treatment: '前歯部分マウスピース矯正（透明アライナー）＋デュアルホワイトニング特別セット',
      duration: '約5ヶ月（通院6回）',
      price: '￥418,000（矯正＋ホワイトニングセット割適用）',
      risk: 'マウスピース装着時間（1日20時間以上）が不足すると計画通りに動かない場合があります。矯正後の後戻り防止のためリテーナー装着が必要です。',
      sliderPos: 35,
    },
    {
      badge: '20代後半女性・ブライダル1ヶ月集中ホワイトニング',
      title: '挙式直前の1ヶ月で、ウェディングドレスに映える自然な白さへ',
      summary:
        '挙式まで残り5週間のタイミングでご相談いただいた患者様。PMTCで表面のステインを丁寧に落とした後、2回のオフィス照射と毎日のホームケアで、写真映えする上品な口元へ仕上げました。',
      treatment: 'PMTCクリーニング1回＋オフィスホワイトニング2回＋ホームホワイトニングセット',
      duration: '約1ヶ月（通院2回）',
      price: '￥74,800（1ヶ月集中コース）',
      risk: '一時的な知覚過敏が生じる場合があります。詰め物・被せ物の色は白くならないため、事前に色調バランスを確認のうえ施術します。',
      sliderPos: 62,
    },
  ];

  const caseTabs = document.querySelectorAll('.case-tab');
  const caseBadge = document.getElementById('caseBadge');
  const caseTitle = document.getElementById('caseTitle');
  const caseSummary = document.getElementById('caseSummary');
  const caseTreatment = document.getElementById('caseTreatment');
  const caseDuration = document.getElementById('caseDuration');
  const casePrice = document.getElementById('casePrice');
  const caseRisk = document.getElementById('caseRisk');

  caseTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const idx = Number(tab.dataset.case);
      const data = caseData[idx];
      if (!data) return;

      caseTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (caseBadge) caseBadge.textContent = data.badge;
      if (caseTitle) caseTitle.textContent = data.title;
      if (caseSummary) caseSummary.textContent = data.summary;
      if (caseTreatment) caseTreatment.textContent = data.treatment;
      if (caseDuration) caseDuration.textContent = data.duration;
      if (casePrice) casePrice.textContent = data.price;
      if (caseRisk) caseRisk.textContent = data.risk;

      if (baRange && baContainer) {
        baRange.value = String(data.sliderPos);
        baContainer.style.setProperty('--pos', `${data.sliderPos}%`);
      }
    });
  });

  // 6. かんたん料金シミュレーター
  const simCheckboxes = document.querySelectorAll('#simOptions input[type="checkbox"]');
  const simTotalEl = document.getElementById('simTotal');
  const simMonthlyEl = document.getElementById('simMonthly');
  const applySimBtn = document.getElementById('applySimToReserve');

  const formatYen = (num) => `￥${num.toLocaleString('ja-JP')}`;

  const updateSimulator = () => {
    let total = 0;
    simCheckboxes.forEach((cb) => {
      if (cb.checked) total += Number(cb.value);
    });
    // 60回・年率5.0%相当の簡易分割係数
    const monthly = total > 0 ? Math.round((total * 1.132) / 60 / 100) * 100 : 0;
    if (simTotalEl) simTotalEl.textContent = formatYen(total);
    if (simMonthlyEl) simMonthlyEl.textContent = `${formatYen(monthly)} / 月`;
  };

  simCheckboxes.forEach((cb) => cb.addEventListener('change', updateSimulator));
  updateSimulator();

  if (applySimBtn) {
    applySimBtn.addEventListener('click', () => {
      const selectedNames = Array.from(simCheckboxes)
        .filter((cb) => cb.checked)
        .map((cb) => cb.dataset.name);
      const resMessage = document.getElementById('resMessage');
      const resMenu = document.getElementById('resMenu');

      if (selectedNames.length > 0 && resMessage) {
        resMessage.value = `【料金シミュレーター選択メニュー】\n・${selectedNames.join('\n・')}\n合計目安：${simTotalEl ? simTotalEl.textContent : ''}`;
      }
      if (resMenu && !resMenu.value) {
        resMenu.value = '初回無料カウンセリング（ホワイトニング＋矯正セット）';
      }
      const reserveSection = document.getElementById('reserve');
      if (reserveSection) {
        reserveSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // 7. よくある質問（アコーディオン＋カテゴリフィルター）
  const qaItems = document.querySelectorAll('.qa-item');
  qaItems.forEach((item) => {
    const btn = item.querySelector('.qa-question');
    const answer = item.querySelector('.qa-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      answer.style.maxHeight = isOpen ? `${answer.scrollHeight}px` : '0px';
    });
  });

  const qaFilterBtns = document.querySelectorAll('.qa-filter-btn');
  qaFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      qaFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      qaItems.forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.classList.toggle('hidden', !match);
      });
    });
  });

  // 8. ギャラリー Lightbox モーダル
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lightboxImg.src = item.dataset.img || '';
      lightboxImg.alt = item.querySelector('img')?.alt || '';
      lightboxCaption.textContent = item.dataset.caption || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeDrawer();
    }
  });

  // 9. WEB無料カウンセリング予約フォーム（デモ送信）
  const reserveForm = document.getElementById('reserveForm');
  const formFeedback = document.getElementById('formFeedback');
  const resDate = document.getElementById('resDate');

  if (resDate) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    resDate.min = `${yyyy}-${mm}-${dd}`;
  }

  if (reserveForm && formFeedback) {
    reserveForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const menu = reserveForm.menu.value.trim();
      const date = reserveForm.date.value.trim();
      const time = reserveForm.time.value.trim();
      const name = reserveForm.name.value.trim();
      const tel = reserveForm.tel.value.trim();
      const email = reserveForm.email.value.trim();

      if (!menu || !date || !time || !name || !tel || !email) {
        formFeedback.style.color = '#c04444';
        formFeedback.textContent = '※ 必須項目をすべてご入力ください。';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        formFeedback.style.color = '#c04444';
        formFeedback.textContent = '※ 正しいメールアドレス形式で入力してください。';
        return;
      }

      formFeedback.style.color = '#3b7d5b';
      formFeedback.textContent = `✓ ${name}様のご予約リクエストを受け付けました（ポートフォリオ用デモ送信）。`;
      reserveForm.reset();
    });
  }
});
