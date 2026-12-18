'use client';

import React from 'react';
import renderTemplate from './portfolio-view';

// Logic ported 1:1 from the Claude Design canvas component (Main.dc.html).
export default class Portfolio extends React.Component {
  constructor(props) {
    super(props);
    this.words = ['SaaS platforms', 'AI-powered apps', 'Chrome Extensions', 'Next.js products'];
    this.state = { tab: 0, shot: 0, pshot: 0, ishot: 0, oshot: 0, lshot: 0, hshot: 0, menu: false, proj: 0, w: 0, n: this.words[0].length, del: false, count: 1, copied: false, name: '', ptype: 'SaaS / MVP', msg: '' };
  }

  componentDidMount() {
    this.mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.onMq = () => (this.mq.matches ? this.stop() : (this.start(), this.mouse()));
    this.mq.addEventListener('change', this.onMq);
    if (!this.mq.matches) {
      this.setState({ count: 0 });
      const t0 = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - t0) / 1800);
        this.setState({ count: 1 - Math.pow(1 - p, 3) });
        if (p < 1) this.raf = requestAnimationFrame(step);
      };
      this.raf = requestAnimationFrame(step);
      this.start();
      this.mouse();
    }
  }

  componentWillUnmount() {
    this.unmouse && this.unmouse();
    clearInterval(this.timer); this.timer = null;
    clearInterval(this.shotTimer); this.shotTimer = null;
    cancelAnimationFrame(this.raf);
    this.mq && this.mq.removeEventListener('change', this.onMq);
  }

  mouse() {
    if (this.unmouse || !window.matchMedia('(hover: hover)').matches) return;
    const root = document.documentElement; let ev = null, frame = 0, prev = [];
    const keys = ['tilt', 'glow', 'spot', 'mag'];
    const run = () => {
      frame = 0; const e = ev; if (!e) return;
      root.classList.add('mouse');
      root.style.setProperty('--cx', e.clientX + 'px'); root.style.setProperty('--cy', e.clientY + 'px');
      const path = e.composedPath ? e.composedPath() : [];
      const hot = path.some(el => el.tagName === 'A' || el.tagName === 'BUTTON' || el.tagName === 'SUMMARY');
      root.style.setProperty('--cs', hot ? '1.7' : '1');
      const cur = document.querySelector('.cur'); if (cur) cur.classList.toggle('on', hot);
      const now = path.filter(el => el && el.classList && keys.some(k => el.classList.contains(k)));
      prev.forEach(el => { if (!now.includes(el)) { ['--rx', '--ry', '--mgx', '--mgy'].forEach(v => el.style.removeProperty(v)); } });
      now.forEach(el => {
        const r = el.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        el.style.setProperty('--gx', (x * 100) + '%'); el.style.setProperty('--gy', (y * 100) + '%');
        if (el.classList.contains('tilt')) { el.style.setProperty('--rx', ((x - .5) * 12) + 'deg'); el.style.setProperty('--ry', ((.5 - y) * 10) + 'deg'); }
        if (el.classList.contains('spot')) { el.style.setProperty('--px', (x - .5) * 2); el.style.setProperty('--py', Math.max(-1, Math.min(1, (e.clientY / window.innerHeight - .5) * 2))); }
        if (el.classList.contains('mag')) { el.style.setProperty('--mgx', ((x - .5) * 14) + 'px'); el.style.setProperty('--mgy', ((y - .5) * 12) + 'px'); }
      });
      prev = now;
    };
    const onMove = (e) => { ev = e; if (!frame) frame = requestAnimationFrame(run); };
    const onLeave = () => root.classList.remove('mouse');
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    this.unmouse = () => { window.removeEventListener('pointermove', onMove); document.removeEventListener('mouseleave', onLeave); cancelAnimationFrame(frame); root.classList.remove('mouse'); this.unmouse = null; };
  }

  start() {
    if (!this.shotTimer) this.shotTimer = setInterval(() => this.setState((st) => ({ shot: this.userPicked ? st.shot : (st.shot + 1) % 3, pshot: this.pPicked ? st.pshot : (st.pshot + 1) % 3, ishot: this.iPicked ? st.ishot : (st.ishot + 1) % 2, oshot: this.oPicked ? st.oshot : (st.oshot + 1) % 3, lshot: this.lPicked ? st.lshot : (st.lshot + 1) % 2, hshot: this.hPicked ? st.hshot : (st.hshot + 1) % 4 })), 4500);
    if (this.timer) return;
    this.timer = setInterval(() => {
      const { w, n, del } = this.state; const word = this.words[w];
      if (!del && n >= word.length) { this.hold = (this.hold || 0) + 1; if (this.hold > 22) { this.hold = 0; this.setState({ del: true }); } return; }
      if (del && n <= 0) { this.setState({ del: false, w: (w + 1) % this.words.length }); return; }
      this.setState({ n: n + (del ? -1 : 1) });
    }, 70);
  }

  stop() {
    this.unmouse && this.unmouse();
    clearInterval(this.timer); this.timer = null;
    clearInterval(this.shotTimer); this.shotTimer = null;
    this.setState({ count: 1, n: this.words[this.state.w].length, del: false });
  }

  renderVals() {
    const accent = this.props.accent ?? '#0F766E';
    const phone = '917567219894', email = 'simalchaudhari20496@gmail.com';
    const s = this.state, c = s.count;
    const I = {
      code: 'M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16',
      layers: 'M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5',
      puzzle: 'M4 7h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4h-4a2 2 0 1 0-4 0H4v-4a2 2 0 1 0 0-4z',
      globe: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM2 12h20M12 2c3 3 4.5 6.5 4.5 10S15 19 12 22M12 2C9 5 7.5 8.5 7.5 12S9 19 12 22',
      spark: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',
      cloud: 'M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 8z',
      shield: 'M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5zM9 12l2 2 4-4',
      heart: 'M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6-8 11-8 11z',
      flow: 'M5 3v6M5 15v6M19 3v18M5 9a3 3 0 1 0 0 6M5 12h8a6 6 0 0 0 6-6'
    };
    const stackData = [
      { label: 'Frontend', tools: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'Redux', 'HTML5', 'CSS3', 'Tailwind CSS'] },
      { label: 'Backend', tools: ['Node.js', 'Express.js', 'NestJS', 'Python', 'PHP', 'Laravel'] },
      { label: 'CMS & E-commerce', tools: ['WordPress', 'WooCommerce', 'Elementor', 'Custom Plugins', 'Custom Themes'] },
      { label: 'Browser', tools: ['Chrome Extensions', 'Manifest V3', 'Chrome APIs', 'Browser Automation'] },
      { label: 'Databases', tools: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis'] },
      { label: 'AI & Automation', tools: ['OpenAI API', 'LLM Integration', 'AI Agents', 'Flowise', 'Workflow Automation'] },
      { label: 'Cloud & DevOps', tools: ['AWS', 'Docker', 'CI/CD', 'Vercel', 'Firebase'] },
      { label: 'Mobile', tools: ['React Native', 'Firebase'] }
    ];
    const a = stackData[s.tab];
    const ticker = ['React.js', 'Next.js', 'Node.js', 'TypeScript', 'NestJS', 'Python', 'PostgreSQL', 'MongoDB', 'OpenAI API', 'Chrome Extensions', 'WordPress', 'AWS', 'Docker', 'Stripe'];
    const enquiry = `Hi Simal, I'm ${s.name || '[your name]'}.\nProject type: ${s.ptype}\n\n${s.msg || '[a few lines about your project]'}`;
    const shotData = [
      { label: 'Home', src: '/images/aifluency-home.webp', alt: 'AI Fluency home page with learner, organisation and institution paths' },
      { label: 'AI Resources', src: '/images/aifluency-resources.webp', alt: 'AI Resources page with playbook prompt libraries by category' },
      { label: 'Readiness Assessment', src: '/images/aifluency-readiness.png', alt: 'AI Readiness Assessment with maturity levels and scored questionnaire' }
    ];
    const pData = [
      { label: 'Analytics dashboard', src: '/images/plusfive-dashboard.webp', alt: 'Plusfive overview dashboard with revenue, at-risk customers and rating charts' },
      { label: 'Booking calendar', src: '/images/plusfive-calendar.webp', alt: 'Plusfive appointment calendar with day view and service picker' },
      { label: 'Business page', src: '/images/plusfive-business-page.webp', alt: 'A business booking page built on Plusfive, with contact and social links' }
    ];
    const iData = [
      { label: 'Home', src: '/images/intecomart-home.webp', alt: 'IntecoMart home page with product categories and top products' },
      { label: 'Product catalogue', src: '/images/intecomart-catalogue.webp', alt: 'IntecoMart product listing grid with prices' }
    ];
    const projData = [
      { name: 'AI Fluency', kind: 'Enterprise AI platform Â· ISCA', dot: '#0F766E', dotBg: '#E4F3F0' },
      { name: 'Plusfive', kind: 'Booking & management SaaS', dot: '#DB2777', dotBg: '#FCE7F3' },
      { name: 'IntecoMart', kind: 'B2B industrial e-commerce', dot: '#EA580C', dotBg: '#FFF3E8' }
    ];
    const IG = {
      card: 'M2 6h20v12H2zM2 10h20M6 15h4',
      key: 'M15 7a4 4 0 1 1-3.5 6L4 20.5V22h3v-2h2v-2h2l1.5-1.5A4 4 0 0 1 15 7zM16 9h.01',
      bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
      brain: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',
      bot: 'M5 8h14v11H5zM12 4v4M9 13h.01M15 13h.01M9 16.5h6M2 12v3M22 12v3',
      chat: 'M4 4h16v12H8l-4 4zM8 9h8M8 12h5'
    };
    const oImgs = [
      { src: '/images/otl-home.webp', label: 'home page' },
      { src: '/images/otl-features.webp', label: 'features and quick view' },
      { src: '/images/otl-login.webp', label: 'login screen' }
    ];
    const lImgs = [
      { src: '/images/librums-library.webp', label: 'book library by genre' },
      { src: '/images/librums-login.webp', label: 'login screen' }
    ];
    const dotsFor = (imgs, cur, key, flag) => imgs.map((x, i) => ({ label: 'Show ' + x.label, selected: i === cur ? 'true' : 'false', w: i === cur ? '22px' : '8px', bg: i === cur ? '#0A1412' : 'rgba(10,20,18,.3)', pick: () => { this[flag] = true; this.setState({ [key]: i }); } }));
    const hImgs = [
      { src: '/images/hipaamart-home.webp', label: 'home page' },
      { src: '/images/hipaamart-plans.webp', label: 'plans and pricing' },
      { src: '/images/hipaamart-admin.webp', label: 'admin dashboard' },
      { src: '/images/hipaamart-offices.webp', label: 'offices map' }
    ];
    const moreProjects = [
      { cls: 'wide', title: 'Hipaamart – HIPAA Compliance & Training Platform', tag: 'Healthcare · Compliance SaaS', dot: '#2563EB', img: hImgs[s.hshot].src, alt: 'Hipaamart platform: ' + hImgs[s.hshot].label, url: '', site: '', hasUrl: false,
        dots: dotsFor(hImgs, s.hshot, 'hshot', 'hPicked'),
        desc: 'A one-stop platform that helps medical and health-related practices meet HIPAA requirements easily and efficiently.',
        items: ['Training videos on handling patients\' confidential information', 'Self-paced tests after each training module', 'Admin dashboard with charts by role, training and risk assessments', 'Offices on Google Maps, plus Stripe subscriptions priced per user'],
        chipLabel: 'Skills and deliverables', chips: ['Laravel', 'PHP', 'MySQL', 'Firebase', 'Google APIs', 'Stripe', 'JavaScript'] },
      { cls: 'wide', title: 'OTL – Order, Product & Reporting Platform', tag: 'E-commerce · POS · Payments', dot: '#16A34A', img: oImgs[s.oshot].src, alt: 'OTL platform: ' + oImgs[s.oshot].label, url: '', site: '', hasUrl: false,
        dots: dotsFor(oImgs, s.oshot, 'oshot', 'oPicked'),
        desc: 'A robust platform to streamline orders and products and generate insightful reports — for e-commerce businesses or any organisation that needs a central system for its inventory.',
        items: ['Order management from creation to fulfilment and delivery', 'Product and inventory management in one place', 'Insightful reports to track performance', 'Stripe online payments, with separate store, restaurant and admin logins'],
        chipLabel: 'Skills and deliverables', chips: ['Laravel', 'PHP', 'MySQL', 'Stripe', 'Google APIs', 'Bootstrap', 'JavaScript', 'HTML', 'CSS'] },
      { cls: '', title: 'EmployHer – Women-Focused Talent & Hiring Platform', tag: 'Hiring · Video profiles', dot: '#E11D8F', img: '/images/employher.webp', alt: 'EmployHer platform shown on laptop, tablet and phone', url: 'https://employher.com/', site: 'employher.com', hasUrl: true, dots: [],
        desc: 'A platform built to create a more inclusive and equitable workforce — empowering women professionals and connecting them with meaningful job opportunities, so organisations can close the gender gap.',
        items: ['Personalised profiles for skills, experience, achievements and career goals', 'Video profiles that show personality, soft skills and personal brand', 'Employers can discover and connect with exceptional female talent', 'Professional networking for women and gender-diverse people'],
        chipLabel: 'Key features', chips: ['Talent profiles', 'Video profiles', 'Job applications', 'Employer search', 'Networking', 'Responsive UI'] },
      { cls: '', title: 'Studkz – Student Learning & Resources Platform', tag: 'EdTech · Real-time chat', dot: '#65A30D', img: '/images/studkz.webp', alt: 'Stud.kz platform shown on laptop, tablet and phone', url: 'https://studkz.pro/', site: 'studkz.pro', hasUrl: true, dots: [],
        desc: 'An online platform that gives students a one-stop destination for academic support — with easy social login, a full chat system, libraries, books and more.',
        items: ['One-tap sign-in with Google and Apple accounts', 'Real-time chat system built with Socket.io', 'Libraries, books, files and saved favourites', 'Search in English, Kazakh and Russian'],
        chipLabel: 'Skills and deliverables', chips: ['React', 'Redux', 'Node.js', 'Express.js', 'Socket.io', 'PHP', 'MySQL', 'Google APIs', 'Material Design', 'JavaScript'] },
      { cls: '', title: 'Librums – Digital Library & Writing Platform', tag: 'Publishing · Digital library', dot: '#14B8A6', img: lImgs[s.lshot].src, alt: 'Librums platform: ' + lImgs[s.lshot].label, url: '', site: '', hasUrl: false,
        dots: dotsFor(lImgs, s.lshot, 'lshot', 'lPicked'),
        desc: 'A dynamic digital library where authors write new books, edit their previous works and upload books to share with readers worldwide.',
        items: ['Distraction-free writing environment for authors', 'Edit and manage previously published works', 'Upload and share books with readers worldwide', 'Browse by genre, with views, likes and shares on every book'],
        chipLabel: 'Skills and deliverables', chips: ['Angular', 'Node.js', 'TypeScript', 'MongoDB'] }
    ];
    const integrations = [
      { num: '01', icon: IG.card, color: '#34D399', bg: 'rgba(52,211,153,.12)', title: 'Payment gateways', desc: 'Secure checkout, subscriptions and recurring billing, with webhooks that keep orders, invoices and access in sync.', items: ['One-off payments and subscription plans', 'Webhooks for payment status and refunds', 'Invoices, receipts and billing dashboards'], chips: ['Stripe', 'PayPal', 'Webhooks', 'Subscriptions'] },
      { num: '02', icon: IG.key, color: '#FBBF24', bg: 'rgba(251,191,36,.12)', title: 'SSO & secure login', desc: 'Single sign-on and secure authentication, so users sign in once with the accounts they already use.', items: ['Single sign-on with Salesforce, Google and Apple', 'Secure sessions and token-based auth', 'Role-based access and permissions'], chips: ['Salesforce SSO', 'Google login', 'Apple login', 'OAuth 2.0', 'JWT'] },
      { num: '03', icon: IG.bolt, color: '#60A5FA', bg: 'rgba(96,165,250,.12)', title: 'Real-time with sockets', desc: 'Live updates without refreshing: dashboards, bookings, notifications and chat that change the moment data does.', items: ['Live dashboards and status updates', 'Instant notifications and alerts', 'Scalable socket servers on Node.js'], chips: ['Socket.IO', 'WebSockets', 'Node.js', 'Redis'] },
      { num: '04', icon: IG.brain, color: '#A78BFA', bg: 'rgba(167,139,250,.14)', title: 'AI API integration', desc: 'Add AI to new or existing products: content generation, smart search, summaries and automated workflows.', items: ['OpenAI API and LLM-powered features', 'AI agents and workflow automation', 'Prompt design, guardrails and cost control'], chips: ['OpenAI API', 'LLMs', 'Flowise', 'Python'] },
      { num: '05', icon: IG.bot, color: '#F472B6', bg: 'rgba(244,114,182,.13)', title: 'AI chatbots', desc: 'Chatbots that answer questions, guide users and support customers around the clock, built on your own content.', items: ['Chatbots trained on your documents and data', 'Website and in-app chat widgets', 'Conversation history and admin controls'], chips: ['AI Chatbot', 'OpenAI API', 'React', 'Node.js'] },
      { num: '06', icon: IG.chat, color: '#2DD4AA', bg: 'rgba(45,212,170,.12)', title: 'Messaging & notifications', desc: 'In-app chat and automated messages that keep customers and teams informed at every step.', items: ['One-to-one and group in-app messaging', 'Email and push notifications', 'Automated reminders and status updates'], chips: ['In-app chat', 'Socket.IO', 'Email', 'Push'] }
    ];
    const hub = [
      { label: 'Payments', icon: IG.card, color: '#34D399', bg: 'rgba(52,211,153,.15)', x: '50%', y: '11.4%', delay: '0s' },
      { label: 'SSO login', icon: IG.key, color: '#FBBF24', bg: 'rgba(251,191,36,.15)', x: '83.4%', y: '30.7%', delay: '-1s' },
      { label: 'Sockets', icon: IG.bolt, color: '#60A5FA', bg: 'rgba(96,165,250,.15)', x: '83.4%', y: '69.3%', delay: '-2s' },
      { label: 'Messaging', icon: IG.chat, color: '#2DD4AA', bg: 'rgba(45,212,170,.15)', x: '50%', y: '88.6%', delay: '-3s' },
      { label: 'Chatbots', icon: IG.bot, color: '#F472B6', bg: 'rgba(244,114,182,.15)', x: '16.6%', y: '69.3%', delay: '-4s' },
      { label: 'AI APIs', icon: IG.brain, color: '#A78BFA', bg: 'rgba(167,139,250,.15)', x: '16.6%', y: '30.7%', delay: '-5s' }
    ];
    const shotTab = (list, cur, key, flag) => list.map((x, i) => ({
      ...x,
      opacity: i === cur ? 1 : 0, selected: i === cur ? 'true' : 'false',
      bg: i === cur ? '#0A1412' : '#FFFFFF', fg: i === cur ? '#FFFFFF' : '#14201C', border: i === cur ? '#0A1412' : '#D9D2C4',
      pick: () => { this[flag] = true; this.setState({ [key]: i }); }
    }));
    return {
      integrations, hub, moreProjects,
      accent,
      showAi: s.proj === 0, showPf: s.proj === 1, showIm: s.proj === 2,
      goAi: () => this.setState({ proj: 0 }), goPf: () => this.setState({ proj: 1 }), goIm: () => this.setState({ proj: 2 }),
      projTabs: projData.map((x, i) => ({
        ...x,
        selected: i === s.proj ? 'true' : 'false',
        bg: i === s.proj ? '#0A1412' : '#FFFFFF', fg: i === s.proj ? '#FFFFFF' : '#14201C',
        sub: i === s.proj ? '#AEBDB7' : '#5B6B65', border: i === s.proj ? '#0A1412' : '#E6E1D6',
        shadow: i === s.proj ? '0 20px 40px -20px rgba(20,32,28,.6)' : 'none',
        pick: () => this.setState({ proj: i })
      })),
      menuOpen: s.menu ? 'true' : 'false', menuOpenBool: s.menu,
      menuIcon: s.menu ? 'M6 6l12 12M18 6L6 18' : 'M4 7h16M4 12h16M4 17h16',
      toggleMenu: () => this.setState((st) => ({ menu: !st.menu })),
      closeMenu: () => this.setState({ menu: false }),
      iLabel: iData[s.ishot].label,
      ishots: shotTab(iData, s.ishot, 'ishot', 'iPicked'),
      pLabel: pData[s.pshot].label,
      pshots: shotTab(pData, s.pshot, 'pshot', 'pPicked'),
      shots: shotTab(shotData, s.shot, 'shot', 'userPicked'),
      typed: this.words[s.w].slice(0, s.n) || 'Â ',
      waLink: `https://wa.me/${phone}?text=${encodeURIComponent('Hi Simal, I found your portfolio and would like to discuss a project.')}`,
      waEnquiry: `https://wa.me/${phone}?text=${encodeURIComponent(enquiry)}`,
      mailEnquiry: `mailto:${email}?subject=${encodeURIComponent('Project enquiry: ' + s.ptype)}&body=${encodeURIComponent(enquiry)}`,
      name: s.name, ptype: s.ptype, msg: s.msg,
      onName: (e) => this.setState({ name: e.target.value }),
      onType: (e) => this.setState({ ptype: e.target.value }),
      onMsg: (e) => this.setState({ msg: e.target.value }),
      copyLabel: s.copied ? 'Copied âœ“' : 'Copy',
      copyEmail: () => {
        if (navigator.clipboard) navigator.clipboard.writeText(email).then(() => { this.setState({ copied: true }); setTimeout(() => this.setState({ copied: false }), 2000); }, () => {});
      },
      stats: [
        { value: Math.round(9 * c) + '+ years', label: 'Professional development experience' },
        { value: Math.round(50 * c) + '+', label: 'Projects completed' },
        { value: Math.round(6000 * c).toLocaleString('en-US') + '+', label: 'Hours delivered on Upwork' },
        { value: Math.round(100 * c) + '%', label: 'Job Success Score on Upwork' }
      ],
      marquee: ticker.concat(ticker),
      services: [
        { num: '01', icon: I.code, title: 'Full Stack Web Development', items: ['React.js and Next.js applications', 'Node.js, Express.js and NestJS backends', 'REST API and GraphQL development', 'Admin dashboards, CRMs and business portals', 'Payment gateway and third-party API integrations'] },
        { num: '02', icon: I.layers, title: 'SaaS & MVP Development', items: ['SaaS MVPs from concept to launch', 'Multi-tenant architecture and role-based access', 'Subscriptions, billing, Stripe and PayPal', 'Booking, marketplace and e-commerce platforms', 'Scalable backend and database design'] },
        { num: '03', icon: I.puzzle, title: 'Chrome Extensions', items: ['Custom extensions on Manifest V3', 'Service workers and content scripts', 'Browser and workflow automation', 'Web scraping and data extraction', 'Extension-to-backend API integration'] },
        { num: '04', icon: I.globe, title: 'WordPress & WooCommerce', items: ['Custom WordPress websites', 'Custom themes and plugins', 'WooCommerce and Elementor builds', 'WordPress REST API integration', 'Migration, maintenance and performance'] },
        { num: '05', icon: I.spark, title: 'AI Integration & Automation', items: ['OpenAI API and LLM-powered apps', 'AI assistants and chatbots', 'AI agent and workflow integrations', 'Flowise and third-party AI tools', 'Business process automation'] },
        { num: '06', icon: I.cloud, title: 'Backend, Cloud & DevOps', items: ['Python and PHP backend development', 'PostgreSQL, MongoDB, MySQL and Redis', 'AWS deployment and infrastructure', 'Docker and CI/CD pipelines', 'Database optimisation and production support'] }
      ],
      stack: stackData.map((x, i) => ({
        label: x.label,
        selected: i === s.tab ? 'true' : 'false',
        bg: i === s.tab ? '#0A1412' : '#FFFFFF',
        fg: i === s.tab ? '#FFFFFF' : '#14201C',
        border: i === s.tab ? '#0A1412' : '#D9D2C4',
        pick: () => this.setState({ tab: i })
      })),
      active: { label: a.label, tools: a.tools.map((t, i) => ({ name: t, delay: (i * 0.05) + 's' })), count: a.tools.length + ' tools' },
      projects: [
        { num: '01', icon: I.shield, tint: '#E6F8F2', ink: '#0B7A5E', tag: 'Full stack', title: 'Gaming platform with KYC verification', note: 'Full-stack gaming platform including identity verification.' },
        { num: '02', icon: I.heart, tint: '#FFEEF1', ink: '#C0264A', tag: 'Health', title: 'Healthcare and nutrition web apps', note: 'Web applications for healthcare and nutrition use cases.' },
        { num: '03', icon: I.flow, tint: '#EAF5FF', ink: '#1667B8', tag: 'Automation', title: 'Business automation and API integrations', note: 'Platforms connecting business systems and automating workflows.' }
      ],
      steps: [
        { num: '01', bg: accent, fg: '#FFFFFF', title: 'Plan', text: 'Discuss your goals, requirements, technical approach, timeline and budget.' },
        { num: '02', bg: '#E4F3F0', fg: '#0F766E', title: 'Develop', text: 'Clean, maintainable, scalable code with regular project updates.' },
        { num: '03', bg: '#E4F3F0', fg: '#0F766E', title: 'Deliver', text: 'Deployment to production on AWS, Vercel or Firebase, with CI/CD.' },
        { num: '04', bg: '#E4F3F0', fg: '#0F766E', title: 'Support', text: 'Maintenance, new features and performance improvements.' }
      ],
      reasons: ['50+ projects completed', '9+ years of professional development', 'Payment, SSO, real-time and AI integrations', 'Upwork Top Rated Plus', '100% Job Success Score', '6,000+ hours delivered on Upwork', 'Frontend, backend and full-stack expertise', 'Experience with international clients', 'Clean, maintainable, scalable code', 'Clear communication and regular updates']
    };
  }

  render() {
    return renderTemplate(this.renderVals());
  }
}
