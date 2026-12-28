// app/components/Header.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const [open, setOpen] = useState(false);
  // スマホ（md未満）のみ：下スクロールで隠し、上スクロールで表示する
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    const THRESHOLD = 8; // 小さな揺れでは切り替えない
    const TOP_ZONE = 80; // ページ上部では常に表示
    let ticking = false;
    lastY.current = window.scrollY;

    const update = () => {
      ticking = false;
      const y = window.scrollY;
      if (window.innerWidth >= 768 || y <= TOP_ZONE) {
        setHidden(false);
      } else if (y - lastY.current > THRESHOLD) {
        setHidden(true);
      } else if (lastY.current - y > THRESHOLD) {
        setHidden(false);
      } else {
        return;
      }
      lastY.current = y;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // メニューを開いている間は隠さない
  const isHidden = hidden && !open;

  const headerCls =
    "fixed top-0 left-0 w-full z-50 bg-white text-gray-900 shadow-sm border-b border-gray-200 transition-transform duration-300 md:translate-y-0";

  const linkCls =
    "hover:text-violet-600 transition-colors text-gray-700 hover:text-gray-900";

  return (
    <header className={`${headerCls} ${isHidden ? "-translate-y-full" : "translate-y-0"}`}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center gap-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center space-x-2 cursor-pointer hover:opacity-90 shrink-0"
          onClick={() => setOpen(false)}
          aria-label="なないろ風営届出サポート"
        >
          <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white">
            <Image
              src="/NANAIRO_transparent.png"
              alt="なないろ風営届出サポート"
              width={32}
              height={32}
              className="object-contain"
              priority
            />
          </div>

          <div className="font-bold text-lg lg:text-xl tracking-tight flex flex-col leading-none text-gray-900 whitespace-nowrap">
            <span>なないろ風営届出サポート</span>
            <span className="text-[10px] ml-[2px] mt-[4px] opacity-70 font-normal tracking-wider text-gray-600">
              FUUEI TODOKEDE SUPPORT
            </span>
          </div>
        </Link>

        {/* PC Nav */}
        <nav className="hidden md:flex flex-1 min-w-0 flex-wrap justify-end items-center gap-x-[clamp(12px,2.2vw,32px)] gap-y-1 text-[clamp(12px,1.1vw,14px)] tracking-[clamp(0px,0.1vw,1.4px)] font-bold uppercase [&>a]:whitespace-nowrap">
          {/* <Link href="/#about" className={linkCls}>
            サービス特徴
          </Link> */}
          <Link href="/#pricing" className={linkCls}>
            料金プラン
          </Link>
          <Link href="/blog" className={linkCls}>
            実務コラム
          </Link>
          <Link href="/#flow" className={linkCls}>
            ご依頼の流れ
          </Link>
          <Link href="/#contact" className={linkCls}>
            お問い合わせ
          </Link>
          <Link href="/operator" className={linkCls}>
            運営者情報
          </Link>
        </nav>

        {/* Mobile: Hamburger */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg hover:bg-black/10 transition"
          aria-label="メニューを開く"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-5 h-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-3 text-sm font-bold tracking-widest">
            {/* <a href="/#about" className={linkCls} onClick={() => setOpen(false)}>
              サービス特徴
            </a> */}
            <a href="/#services" className={linkCls} onClick={() => setOpen(false)}>
              対応業務
            </a>
            <a href="/#pricing" className={linkCls} onClick={() => setOpen(false)}>
              料金プラン
            </a>
            <Link href="/blog" className={linkCls} onClick={() => setOpen(false)}>
              実務コラム
            </Link>
            <a href="/#flow" className={linkCls} onClick={() => setOpen(false)}>
              ご依頼の流れ
            </a>
            <a href="/#contact" className={linkCls} onClick={() => setOpen(false)}>
              お問い合わせ
            </a>
            <Link href="/operator" className={linkCls} onClick={() => setOpen(false)}>
              運営者情報
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
