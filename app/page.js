"use client";

import React, { useState } from "react";

const KAKAO_OPENCHAT_URL = "https://open.kakao.com/o/sk6MhfVg";

const quickMenus = [
  { icon: "📣", title: "공지", href: "#notice" },
  { icon: "🎤", title: "축가영상", href: "#services" },
  { icon: "🎞️", title: "식전영상", href: "#services" },
  { icon: "🖼️", title: "사진영상", href: "#services" },
  { icon: "✨", title: "업스케일", href: "#upscale" },
  { icon: "💬", title: "문의", href: "#contact" },
];

const services = [
  {
    title: "축가영상",
    desc: "결혼식의 분위기에 맞춰 사진, 문구, 음악을 감성적으로 구성하는 웨딩 축가 영상 제작 서비스입니다.",
  },
  {
    title: "식전영상",
    desc: "예식 시작 전 하객분들이 자연스럽게 감상할 수 있는 오프닝용 식전 영상을 제작합니다.",
  },
  {
    title: "사진영상",
    desc: "보유하신 사진을 활용해 웨딩, 기념일, 행사에 어울리는 감성적인 영상으로 완성합니다.",
  },
  {
    title: "업스케일 / 화질개선",
    desc: "저화질 이미지와 영상을 더욱 선명하고 깔끔하게 개선하여 고급스러운 결과물로 전달합니다.",
  },
];

const works = [
  {
    category: "UPSCALE",
    title: "저화질 이미지/영상 최대 8K 업스케일",
    desc: "흐릿한 사진과 영상을 자연스럽게 개선하고 디테일을 복원합니다.",
  },
  {
    category: "WEDDING FILM",
    title: "감성적인 결혼식 축가 영상 제작",
    desc: "사진, 음악, 문구를 조화롭게 구성해 따뜻한 분위기의 영상을 제작합니다.",
  },
  {
    category: "PRE-WEDDING FILM",
    title: "예식 시작 전 분위기를 완성하는 식전영상",
    desc: "하객분들이 예식 전 자연스럽게 감상할 수 있는 웨딩 오프닝 영상입니다.",
  },
];

export default function Home() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewTitle, setPreviewTitle] = useState("MarkerFilm 미리보기");

  const openPreview = (title) => {
    setPreviewTitle(title);
    setPreviewOpen(true);
  };

  return (
    <main className="min-h-screen bg-[#ebe9e5] text-[#222]">
      <div className="mx-auto max-w-[1100px] px-5 pb-20">
        <header className="pt-8">
          <div className="relative h-[270px] overflow-hidden bg-[#f5f4f1] md:h-[300px]">
            <img
              src="/markerfilm_hero_banner.jpg"
              alt="Marker Film 메인 배너"
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={() => openPreview("MarkerFilm 홈페이지 미리보기")}
              className="absolute bottom-5 right-5 border border-[#3d3d3d] bg-white/80 px-6 py-2 text-sm font-semibold tracking-[0.12em] text-[#3d3d3d] transition hover:bg-[#3d3d3d] hover:text-white"
            >
              미리보기
            </button>
          </div>

          <nav className="border-b border-[#3d3d3d] py-5">
            <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#6c6c6c]">
              <a href="#home" className="hover:text-black">홈</a>
              <a href="#services" className="hover:text-black">축가영상</a>
              <a href="#services" className="hover:text-black">식전영상</a>
              <a href="#services" className="hover:text-black">사진영상</a>
              <a href="#upscale" className="hover:text-black">업스케일</a>
              <a href="#portfolio" className="hover:text-black">포트폴리오</a>
              <a href="#contact" className="hover:text-black">문의</a>
            </div>
          </nav>
        </header>

        <section id="home" className="py-16">
          <div className="grid grid-cols-2 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
            {quickMenus.map((item) => (
              <a key={item.title} href={item.href} className="mx-auto flex w-[120px] flex-col items-center text-center">
                <div className="flex h-[88px] w-[88px] items-center justify-center rounded-[24px] border-2 border-black bg-white text-[38px] shadow-sm transition hover:-translate-y-1">
                  {item.icon}
                </div>
                <p className="mt-4 text-[18px] font-semibold text-[#0d3b6d]">{item.title}</p>
              </a>
            ))}
          </div>
        </section>

        <section id="notice" className="pt-10">
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-[70px_1fr_110px] items-center gap-2">
              <span className="font-bold">공지</span>
              <span className="font-semibold">작업 전 문의 및 일정 확인 부탁드립니다</span>
              <span className="text-right text-[#8f8f8f]">2026. 05. 18.</span>
            </div>
            <div className="grid grid-cols-[70px_1fr_110px] items-center gap-2">
              <span className="font-bold">공지</span>
              <span className="font-semibold">업스케일 서비스 의뢰도 함께 진행 가능합니다</span>
              <span className="text-right text-[#8f8f8f]">2026. 05. 18.</span>
            </div>
          </div>
        </section>

        <section id="services" className="pt-24">
          <p className="text-sm text-[#a09a96]">SERVICE</p>
          <h2 className="mt-3 text-[34px] font-light tracking-[-0.02em] md:text-[44px]">MarkerFilm 서비스</h2>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <div key={service.title} className="border border-[#d8d4cf] bg-[#f7f6f3] p-8">
                <h3 className="text-[24px] font-light">{service.title}</h3>
                <p className="mt-5 leading-8 text-[#666]">{service.desc}</p>
                <button
                  type="button"
                  onClick={() => openPreview(`${service.title} 미리보기`)}
                  className="mt-7 border border-[#3d3d3d] bg-white px-5 py-2 text-sm text-[#3d3d3d] transition hover:bg-[#3d3d3d] hover:text-white"
                >
                  미리보기
                </button>
              </div>
            ))}
          </div>
        </section>

        <section id="portfolio" className="pt-24">
          <p className="text-sm text-[#a09a96]">PORTFOLIO</p>
          <h2 className="mt-3 text-[34px] font-light tracking-[-0.02em] md:text-[44px]">작업 예시</h2>

          <div className="mt-12 space-y-12">
            {works.map((work) => (
              <article key={work.title} className="border-b border-[#d8d4cf] pb-10">
                <p className="text-sm text-[#a09a96]">{work.category}</p>
                <h3 className="mt-5 text-[28px] font-light md:text-[38px]">{work.title}</h3>
                <p className="mt-6 max-w-[760px] leading-8 text-[#666]">{work.desc}</p>
                <button
                  type="button"
                  onClick={() => openPreview(work.title)}
                  className="mt-7 border border-[#3d3d3d] bg-white px-5 py-2 text-sm text-[#3d3d3d] transition hover:bg-[#3d3d3d] hover:text-white"
                >
                  샘플 미리보기
                </button>
              </article>
            ))}
          </div>
        </section>

        <section id="upscale" className="pt-24">
          <div className="border border-[#d8d4cf] bg-[#f7f6f3] p-8 md:p-12">
            <p className="text-sm text-[#a09a96]">UPSCALE</p>
            <h2 className="mt-3 text-[34px] font-light tracking-[-0.02em] md:text-[44px]">저화질 이미지/영상 화질개선</h2>
            <p className="mt-6 max-w-[760px] leading-8 text-[#666]">
              오래된 사진, 흐릿한 이미지, 압축으로 깨진 영상, 화질이 아쉬운 웨딩 영상까지 자연스럽고 선명한 결과물로 개선해드립니다.
            </p>

            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <div className="border border-[#ddd7d2] bg-white px-5 py-4">최대 8K 업스케일</div>
              <div className="border border-[#ddd7d2] bg-white px-5 py-4">이미지 디테일 복원</div>
              <div className="border border-[#ddd7d2] bg-white px-5 py-4">영상 화질 개선</div>
              <div className="border border-[#ddd7d2] bg-white px-5 py-4">SNS / 포트폴리오용 보정</div>
            </div>

            <button
              type="button"
              onClick={() => openPreview("업스케일 Before / After 미리보기")}
              className="mt-10 border border-[#3d3d3d] bg-white px-6 py-3 text-sm font-semibold text-[#3d3d3d] transition hover:bg-[#3d3d3d] hover:text-white"
            >
              업스케일 미리보기
            </button>
          </div>
        </section>

        <section id="contact" className="pt-24">
          <p className="text-sm text-[#a09a96]">CONTACT</p>
          <h2 className="mt-3 text-[34px] font-light tracking-[-0.02em] md:text-[44px]">작업 문의</h2>

          <div className="mt-12 grid gap-10 md:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="leading-8 text-[#666]">
                축가영상, 식전영상, 사진영상, 업스케일 작업 문의를 남겨주시면 확인 후 순차적으로 안내드리겠습니다.
              </p>

              <div className="mt-10 space-y-4 text-[#555]">
                <p>· 작업 전 간단한 상담 후 진행됩니다.</p>
                <p>· 원본 자료 상태에 따라 결과는 달라질 수 있습니다.</p>
                <p>· 일정이 급한 경우 먼저 문의 부탁드립니다.</p>
              </div>
            </div>

            <form className="border border-[#d8d4cf] bg-[#f7f6f3] p-8">
              <div className="space-y-4">
                <input type="text" placeholder="성함 / 업체명" className="w-full border border-[#ddd7d2] bg-white px-4 py-3 outline-none" />
                <input type="text" placeholder="연락처 또는 이메일" className="w-full border border-[#ddd7d2] bg-white px-4 py-3 outline-none" />
                <select className="w-full border border-[#ddd7d2] bg-white px-4 py-3 outline-none" defaultValue="">
                  <option value="" disabled>문의 서비스 선택</option>
                  <option>축가영상</option>
                  <option>식전영상</option>
                  <option>사진영상</option>
                  <option>업스케일 / 화질개선</option>
                </select>
                <textarea placeholder="작업 내용과 원하시는 분위기를 적어주세요" className="h-[160px] w-full border border-[#ddd7d2] bg-white px-4 py-3 outline-none" />
              </div>

              <button
                type="button"
                onClick={() => window.open(KAKAO_OPENCHAT_URL, "_blank", "noopener,noreferrer")}
                className="mt-5 w-full border border-black bg-black px-4 py-3 text-white transition hover:bg-[#222]"
              >
                카카오톡으로 문의하기
              </button>
            </form>
          </div>
        </section>

        <footer className="pt-24">
          <div className="border-t border-[#d8d4cf] pt-8 text-center">
            <p className="font-serif text-[24px] tracking-[0.12em] text-[#7f756f]">MARKER FILM</p>
            <p className="mt-3 text-sm text-[#8f8f8f]">Wedding Film · Pre-Wedding Film · Photo Film · Upscale</p>
          </div>
        </footer>
      </div>

      {previewOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-5">
          <div className="relative w-full max-w-[760px] border border-[#d8d4cf] bg-[#f7f6f3] p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setPreviewOpen(false)}
              className="absolute right-4 top-4 border border-[#3d3d3d] bg-white px-3 py-1 text-sm text-[#3d3d3d] hover:bg-[#3d3d3d] hover:text-white"
            >
              닫기
            </button>

            <p className="text-sm tracking-[0.3em] text-[#a09a96]">PREVIEW</p>
            <h3 className="mt-3 pr-16 text-[28px] font-light md:text-[36px]">{previewTitle}</h3>

            <div className="mt-8 aspect-video border border-[#ddd7d2] bg-white">
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#3d3d3d] text-3xl text-[#3d3d3d]">
                  ▶
                </div>
                <p className="mt-6 text-lg font-semibold text-[#555]">샘플 영상 영역</p>
                <p className="mt-3 max-w-[460px] text-sm leading-6 text-[#777]">
                  실제 홈페이지에서는 이 위치에 유튜브 영상, 비메오 영상, Before/After 이미지, 포트폴리오 썸네일을 연결하면 됩니다.
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-3">
              <div className="border border-[#ddd7d2] bg-white px-4 py-3 text-center text-sm">축가영상 샘플</div>
              <div className="border border-[#ddd7d2] bg-white px-4 py-3 text-center text-sm">식전영상 샘플</div>
              <div className="border border-[#ddd7d2] bg-white px-4 py-3 text-center text-sm">업스케일 샘플</div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
