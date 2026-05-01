'use client';

import { useMemo, useState } from 'react';
import SectionTitle from './SectionTitle';
import { categories, portfolioItems, type PortfolioItem } from '@/data/portfolio';

export default function HomePage() {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>('All');
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filtered = useMemo(
    () => (activeCategory === 'All' ? portfolioItems : portfolioItems.filter((item) => item.category === activeCategory)),
    [activeCategory],
  );

  return (
    <main className="overflow-x-hidden">
      <header className="fixed top-0 z-40 w-full border-b border-white/10 bg-black/60 backdrop-blur">
        <div className="section-padding flex h-16 items-center justify-between">
          <p className="text-sm tracking-[0.3em]">NOIR FRAME</p>
          <a href="#contact" className="rounded-full border border-gold px-4 py-2 text-xs tracking-widest transition-all duration-300 hover:bg-gold hover:text-black">문의하기</a>
        </div>
      </header>

      <section className="noise-overlay relative flex min-h-screen items-center section-padding">
        <div className="absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-35" />
        <div className="animate-fade-up">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-gold">Cinematic Production House</p>
          <h1 className="max-w-5xl text-5xl font-semibold leading-[1.05] md:text-8xl">브랜드의 감정을 영화처럼 제작합니다.</h1>
          <p className="mt-6 max-w-2xl text-zinc-300">기업의 메시지를 시네마틱한 비주얼로 설계하고, 결과로 문의를 만드는 영상 제작 스튜디오.</p>
          <div className="mt-10 flex gap-4">
            <a href="#portfolio" className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition-opacity duration-300 hover:opacity-85">포트폴리오 보기</a>
            <a href="#showreel" className="rounded-full border border-white/30 px-7 py-3 text-sm transition-colors duration-300 hover:border-white">Showreel</a>
          </div>
        </div>
      </section>

      <section id="showreel" className="section-padding py-28">
        <SectionTitle eyebrow="Showreel" title="한 편으로 보는 우리의 톤" />
        <div className="overflow-hidden rounded-2xl border border-white/10 shadow-cinematic transition-transform duration-500 hover:scale-[1.01]">
          <div className="aspect-video bg-black">
            <iframe className="h-full w-full" src="https://www.youtube.com/embed/aqz-KE-bpKQ" title="showreel" allowFullScreen />
          </div>
        </div>
      </section>

      <section id="portfolio" className="section-padding py-28">
        <SectionTitle eyebrow="Portfolio" title="작품으로 증명하는 퀄리티" description="카테고리별 대표 작업을 확인하세요." />
        <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActiveCategory(cat)} className={`rounded-full px-4 py-2 text-sm transition-all duration-300 ${activeCategory === cat ? 'bg-gold text-black' : 'border border-white/20 text-zinc-200 hover:border-white/40'}`}>
              {cat}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group animate-fade-up overflow-hidden rounded-xl border border-white/10 bg-steel text-left"
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              <div className="aspect-video overflow-hidden">
                <img src={item.thumbnail} alt={item.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-gold">{item.category}</p>
                <h3 className="mt-2 text-xl">{item.title}</h3>
                <p className="mt-2 text-sm text-zinc-300">{item.description}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="section-padding py-28"><SectionTitle eyebrow="Services" title="브랜드 목적에 맞는 영상 솔루션" /><div className="grid gap-4 md:grid-cols-3">{['브랜드 필름', '광고/캠페인 영상', '인터뷰/다큐 콘텐츠'].map((s)=> <div key={s} className="rounded-xl border border-white/10 p-6 text-zinc-200 transition-colors duration-300 hover:border-gold/60">{s}</div>)}</div></section>
      <section className="section-padding py-28"><SectionTitle eyebrow="Process" title="전략부터 배포까지 원스톱 제작" /><div className="grid gap-4 md:grid-cols-4">{['01 Discovery','02 Pre-Production','03 Production','04 Post & Delivery'].map((p)=> <div key={p} className="rounded-xl border border-white/10 p-6 transition-colors duration-300 hover:border-gold/60">{p}</div>)}</div></section>
      <section className="section-padding py-28"><SectionTitle eyebrow="About" title="NOIR FRAME은 브랜드의 스토리를 장면으로 번역합니다." description="브랜드 필름과 광고 영상에 특화된 디렉터/PD/촬영/편집 팀으로 구성되어 있으며, 기업 클라이언트의 KPI와 브랜딩 목표를 함께 달성합니다." /></section>

      <section id="contact" className="section-padding py-28">
        <SectionTitle eyebrow="Contact" title="프로젝트를 이야기해 주세요" description="문의 남겨주시면 24시간 내 회신드립니다." />
        <form className="grid gap-4 md:grid-cols-2">
          <input className="rounded-lg border border-white/20 bg-transparent p-3" placeholder="회사명" />
          <input className="rounded-lg border border-white/20 bg-transparent p-3" placeholder="담당자명" />
          <input className="rounded-lg border border-white/20 bg-transparent p-3 md:col-span-2" placeholder="이메일" />
          <textarea className="min-h-32 rounded-lg border border-white/20 bg-transparent p-3 md:col-span-2" placeholder="프로젝트 개요" />
          <button className="rounded-full bg-gold px-6 py-3 font-semibold text-black transition-opacity duration-300 hover:opacity-85 md:col-span-2 md:w-fit">문의 보내기</button>
        </form>
      </section>

      <footer className="section-padding border-t border-white/10 py-10 text-sm text-zinc-400">© 2026 NOIR FRAME STUDIO. All rights reserved.</footer>

      <div className={`fixed inset-0 z-50 grid place-items-center bg-black/85 p-6 transition-opacity duration-300 ${selectedItem ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'}`} onClick={() => setSelectedItem(null)}>
        <div className={`w-full max-w-4xl overflow-hidden rounded-xl border border-white/10 bg-black transition-all duration-300 ${selectedItem ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`} onClick={(e) => e.stopPropagation()}>
          {selectedItem ? (
            <>
              <div className="aspect-video">
                <iframe className="h-full w-full" src={selectedItem.videoUrl} title={selectedItem.title} allowFullScreen />
              </div>
              <div className="p-6">
                <h3 className="text-2xl">{selectedItem.title}</h3>
                <p className="mt-2 text-zinc-300">{selectedItem.description}</p>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </main>
  );
}
