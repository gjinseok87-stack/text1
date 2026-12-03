const CORE_TASKS = [
  {
    id: 'science-rnd',
    category: 'science',
    badge: '과학기술 · R&D 혁신',
    title: '기초연구 강화 및 국가전략기술 육성',
    summary: '대한민국의 미래 먹거리와 기술 주권을 확보하기 위해 기초과학부터 첨단 전략기술까지 연구개발 생태계를 지원합니다.',
    tags: ['기초연구', '반도체·이차전지', '첨단바이오', '연구자 지원'],
    points: [
      '창의적·도전적 기초연구 과제 지원으로 연구자의 자율성과 장기 연구 기반 확대',
      '반도체, 디스플레이, 이차전지, 첨단바이오 등 국가전략기술 초격차 확보',
      '정부출연연구기관과 대학·기업 간 산학연 협력 및 기술사업화 촉진'
    ],
    audience: '대학·연구기관 연구자, 기술 기반 스타트업 및 기업, 이공계 인재',
    howTo: '범부처통합연구지원시스템(IRIS) 및 한국연구재단 공고를 통해 과제 신청'
  },
  {
    id: 'ai-digital',
    category: 'ai',
    badge: '인공지능(AI) · 디지털 전환',
    title: 'AI 일상화 및 디지털 혁신 생태계 조성',
    summary: '국민 누구나 인공지능의 혜택을 누리고 산업 전반의 생산성을 높일 수 있도록 AI 인프라와 인재 양성을 지원합니다.',
    tags: ['생성형 AI', '디지털 인재', '클라우드', '데이터 경제'],
    points: [
      '의료·교육·복지·안전 등 국민 체감형 AI 서비스 확산 및 활용 지원',
      '초·중·고 SW·AI 교육부터 대학원·재직자까지 전 주기 디지털 인재 양성',
      '고성능 컴퓨팅 자원, 데이터 개방, 클라우드 전환 등 중소·벤처기업 성장 지원'
    ],
    audience: '일반 국민, 청년·학생, AI·소프트웨어 기업 및 소상공인',
    howTo: '정보통신산업진흥원(NIPA), 한국지능정보사회진흥원(NIA) 지원사업 포털 확인'
  },
  {
    id: 'network-5g',
    category: 'network',
    badge: '정보통신 · 네트워크',
    title: '차세대 통신망 구축 및 통신비 부담 완화',
    summary: '전국 어디서나 빠르고 안정적인 인터넷을 이용할 수 있는 인프라를 구축하고, 국민의 가계통신비 부담을 낮춥니다.',
    tags: ['5G·6G', '알뜰폰', '요금 감면', '초고속인터넷'],
    points: [
      '농어촌·도서벽지까지 초고속인터넷 및 5G·와이파이 접근성 확대',
      '알뜰폰(MVNO) 활성화 및 5G 중저가 요금제 다양화로 선택권 강화',
      '기초생활수급자·차상위계층·장애인·국가유공자 대상 통신요금 감면 제도 운영'
    ],
    audience: '전 국민, 취약계층, 알뜰폰 이용자 및 통신 서비스 소비자',
    howTo: '복지로·정부24 또는 각 통신사·알뜰폰 허브를 통해 요금 감면 및 가입 신청'
  },
  {
    id: 'cyber-security',
    category: 'security',
    badge: '사이버 보안 · 디지털 안전',
    title: '국가 사이버 안보 및 국민 디지털 안전망 강화',
    summary: '스미싱·보이스피싱·해킹 등 지능화되는 사이버 위협으로부터 국민과 기업의 디지털 자산을 보호합니다.',
    tags: ['118 신고', '스미싱 차단', '개인정보 보호', '정보보호'],
    points: [
      '스미싱·악성 앱·피싱 사이트 탐지 및 신속 차단으로 국민 금융피해 예방',
      '중소기업 대상 정보보호 컨설팅 및 보안 솔루션 도입 지원',
      '국가 주요 정보통신기반시설 보안 점검 및 사이버 위기 경보·대응 체계 운영'
    ],
    audience: '전 국민, 중소·중견기업, 공공·민간 정보보호 담당자',
    howTo: '의심 문자·해킹 피해 시 국번 없이 118(KISA 인터넷침해대응센터)로 즉시 신고'
  },
  {
    id: 'future-tech',
    category: 'future',
    badge: '우주 · 미래 신산업',
    title: '양자과학기술 및 미래 유망 신산업 선도',
    summary: '양자컴퓨팅·양자통신, 차세대 원자력, 첨단 융합기술 등 향후 수십 년을 이끌 미래 핵심 기술을 선제적으로 육성합니다.',
    tags: ['양자기술', '미래에너지', '원천기술', '글로벌 협력'],
    points: [
      '양자컴퓨터·양자암호통신·양자센서 등 양자과학기술 핵심 인력 및 인프라 육성',
      '차세대 에너지·기후변화 대응 기술 및 극한 환경 대응 원천기술 개발',
      '해외 우수 연구기관과의 국제 공동연구 및 글로벌 기술 표준 선도'
    ],
    audience: '미래기술 연구자, 첨단 산업 기업, 이공계 대학원생',
    howTo: '과학기술정보통신부 및 전문기관(NRF·IITP 등) 국제공동연구·원천기술 공고 참조'
  },
  {
    id: 'post-life',
    category: 'post',
    badge: '우정 · 국민생활 서비스',
    title: '전국 우체국 기반 생활·금융·복지 서비스',
    summary: '전국 우체국 네트워크를 통해 보편적 우편·택배 서비스는 물론 서민 금융(예금·보험)과 복지 전달 서비스를 제공합니다.',
    tags: ['우체국 택배', '우체국 예금·보험', '복지등기', '알뜰폰 위탁'],
    points: [
      '도서·산간 지역을 포함한 전국 균일한 우편·소포(택배) 보편적 서비스 제공',
      '국가가 지급을 보장하는 안전한 우체국 예금 및 서민 맞춤형 공익보험 운영',
      '집배원이 취약계층 안부를 확인하고 지자체와 연계하는 복지등기 우편서비스'
    ],
    audience: '전 국민, 농어촌·도서지역 주민, 소상공인 및 취약계층',
    howTo: '가까운 우체국 방문 또는 인터넷우체국(epost.go.kr)·우체국 앱 이용'
  }
];

const CITIZEN_SERVICES = [
  {
    audience: '일반 국민',
    title: '취약계층·어르신 통신요금 감면',
    desc: '기초생활수급자, 차상위계층, 기초연금 수급 어르신 등을 대상으로 이동통신 및 인터넷 요금을 감면해 드립니다.',
    howTo: '이용 방법: 주민센터, 복지로(bokjiro.go.kr) 또는 통신사 고객센터(114) 신청'
  },
  {
    audience: '일반 국민',
    title: '스미싱·해킹 24시간 무료 상담 (118)',
    desc: '출처 불명의 문자 링크를 눌렀거나 악성 앱 설치가 의심될 때 전문가의 점검과 조치 안내를 받을 수 있습니다.',
    howTo: '이용 방법: 국번 없이 118 전화 또는 보호나라(boho.or.kr) 누리집 이용'
  },
  {
    audience: '청년·학생',
    title: 'SW·AI 디지털 인재 양성 프로그램',
    desc: 'SW마에스트로, 이노베이션 아카데미 등 청년들이 실무형 소프트웨어·AI 역량을 키울 수 있는 교육 과정을 지원합니다.',
    howTo: '이용 방법: 정보통신기획평가원(IITP) 및 각 교육기관 모집 공고 확인'
  },
  {
    audience: '청년·학생',
    title: '이공계 대학(원)생 연구장려금 · 장학 지원',
    desc: '미래 과학기술 인재가 학업과 연구에 전념할 수 있도록 이공계 국가장학금 및 연구생활장려금 등을 지원합니다.',
    howTo: '이용 방법: 한국장학재단 및 한국연구재단(NRF) 안내를 통해 신청'
  },
  {
    audience: '연구자·기업',
    title: '국가 R&D 과제 및 기술사업화 지원',
    desc: '대학·출연연·기업이 수행하는 원천기술 개발과 연구 성과의 사업화·창업을 자금과 인프라로 뒷받침합니다.',
    howTo: '이용 방법: 범부처통합연구지원시스템(iris.go.kr)에서 과제 공고 확인 및 접수'
  },
  {
    audience: '소상공인',
    title: '우체국 쇼핑·택배 및 디지털 전환 지원',
    desc: '우체국 쇼핑 온라인 판로 개척, 계약소포 요금 할인, 소상공인 대상 AI·클라우드 기반 매장 운영 도구를 지원합니다.',
    howTo: '이용 방법: 우체국(epost.go.kr) 및 소상공인 디지털 지원사업 공고 확인'
  }
];

const FAQS = [
  {
    q: '과학기술정보통신부는 어떤 일을 하는 부처인가요?',
    a: '과학기술정보통신부는 국가 과학기술 정책과 연구개발(R&D), 인공지능(AI)·소프트웨어·데이터 등 디지털 혁신, 5G·초고속인터넷 등 정보통신 인프라, 사이버 보안, 그리고 우체국(우정사업)을 총괄하는 중앙행정기관입니다.'
  },
  {
    q: '스미싱 문자를 받았거나 해킹이 의심될 때는 어디에 신고하나요?',
    a: '국번 없이 118(한국인터넷진흥원 인터넷침해대응센터)로 전화하시면 24시간 무료로 상담과 대응 안내를 받으실 수 있습니다. 카카오톡 채널 "보호나라"를 통해서도 스미싱 여부를 간편하게 확인할 수 있습니다.'
  },
  {
    q: '통신비 요금 감면 대상인지 어떻게 확인하고 신청하나요?',
    a: '기초생활수급자, 차상위계층, 기초연금 수급자, 장애인, 국가유공자 등이 대상입니다. 복지로 누리집, 정부24, 가까운 주민센터 또는 이용 중인 통신사 고객센터(114)를 통해 자격 확인 및 신청이 가능합니다.'
  },
  {
    q: '정부 R&D 과제나 디지털 지원사업 공고는 어디서 보나요?',
    a: '국가 연구개발(R&D) 과제는 범부처통합연구지원시스템(IRIS)에서 통합 조회·신청할 수 있으며, AI·SW·정보보호 등 ICT 지원사업은 정보통신산업진흥원(NIPA), 한국지능정보사회진흥원(NIA), 정보통신기획평가원(IITP) 등에서 확인하실 수 있습니다.'
  }
];

const state = {
  category: 'all',
  audience: 'all',
  query: ''
};

const tasksGrid = document.getElementById('tasksGrid');
const tasksEmpty = document.getElementById('tasksEmpty');
const servicesGrid = document.getElementById('servicesGrid');
const faqList = document.getElementById('faqList');
const globalSearch = document.getElementById('globalSearch');
const searchClearBtn = document.getElementById('searchClearBtn');

const modal = document.getElementById('detailModal');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalCloseBtn = document.getElementById('modalCloseBtn');
const modalBadge = document.getElementById('modalBadge');
const modalTitle = document.getElementById('modalTitle');
const modalSummary = document.getElementById('modalSummary');
const modalPoints = document.getElementById('modalPoints');
const modalAudience = document.getElementById('modalAudience');
const modalHowTo = document.getElementById('modalHowTo');

function renderTasks() {
  const q = state.query.trim().toLowerCase();
  const filtered = CORE_TASKS.filter((task) => {
    const matchCategory = state.category === 'all' || task.category === state.category;
    const matchQuery =
      !q ||
      task.title.toLowerCase().includes(q) ||
      task.summary.toLowerCase().includes(q) ||
      task.badge.toLowerCase().includes(q) ||
      task.tags.some((t) => t.toLowerCase().includes(q));
    return matchCategory && matchQuery;
  });

  tasksGrid.innerHTML = '';
  tasksEmpty.hidden = filtered.length > 0;

  filtered.forEach((task) => {
    const card = document.createElement('article');
    card.className = 'task-card';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `${task.title} 상세 보기`);
    card.innerHTML = `
      <span class="card-badge">${task.badge}</span>
      <h3>${task.title}</h3>
      <p>${task.summary}</p>
      <div class="card-tags">
        ${task.tags.map((tag) => `<span>#${tag}</span>`).join('')}
      </div>
      <span class="card-more">자세히 보기 →</span>
    `;
    card.addEventListener('click', () => openModal(task));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(task);
      }
    });
    tasksGrid.appendChild(card);
  });
}

function renderServices() {
  const q = state.query.trim().toLowerCase();
  const filtered = CITIZEN_SERVICES.filter((svc) => {
    const matchAudience = state.audience === 'all' || svc.audience === state.audience;
    const matchQuery =
      !q ||
      svc.title.toLowerCase().includes(q) ||
      svc.desc.toLowerCase().includes(q) ||
      svc.audience.toLowerCase().includes(q);
    return matchAudience && matchQuery;
  });

  servicesGrid.innerHTML = filtered.length
    ? filtered
        .map(
          (svc) => `
      <article class="service-card">
        <div class="service-top">
          <span class="service-audience">${svc.audience}</span>
        </div>
        <h3>${svc.title}</h3>
        <p>${svc.desc}</p>
        <div class="service-howto">${svc.howTo}</div>
      </article>
    `
        )
        .join('')
    : '<p class="empty-state">해당 조건에 맞는 국민 혜택이 없습니다.</p>';
}

function renderFaqs() {
  faqList.innerHTML = FAQS.map(
    (item, idx) => `
    <div class="faq-item">
      <button type="button" class="faq-question" aria-expanded="${idx === 0 ? 'true' : 'false'}">
        <span>${item.q}</span>
        <span aria-hidden="true">${idx === 0 ? '−' : '+'}</span>
      </button>
      <div class="faq-answer" ${idx === 0 ? '' : 'hidden'}>${item.a}</div>
    </div>
  `
  ).join('');

  faqList.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const answer = btn.nextElementSibling;
      btn.setAttribute('aria-expanded', String(!expanded));
      btn.lastElementChild.textContent = expanded ? '+' : '−';
      answer.hidden = expanded;
    });
  });
}

function openModal(task) {
  modalBadge.textContent = task.badge;
  modalTitle.textContent = task.title;
  modalSummary.textContent = task.summary;
  modalPoints.innerHTML = task.points.map((p) => `<li>${p}</li>`).join('');
  modalAudience.textContent = task.audience;
  modalHowTo.textContent = task.howTo;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  modalCloseBtn.focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
}

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    state.category = btn.dataset.category;
    renderTasks();
  });
});

document.querySelectorAll('.filter-chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    state.audience = chip.dataset.audience;
    renderServices();
  });
});

globalSearch.addEventListener('input', (e) => {
  state.query = e.target.value;
  searchClearBtn.hidden = !state.query;
  renderTasks();
  renderServices();
});

searchClearBtn.addEventListener('click', () => {
  globalSearch.value = '';
  state.query = '';
  searchClearBtn.hidden = true;
  renderTasks();
  renderServices();
  globalSearch.focus();
});

modalCloseBtn.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) {
    closeModal();
  }
});

renderTasks();
renderServices();
renderFaqs();
