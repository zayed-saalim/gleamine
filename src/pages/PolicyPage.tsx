import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { POLICY_PAGES } from '../data/seed';

export const PolicyPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const key = (slug && slug in POLICY_PAGES ? slug : 'delivery') as keyof typeof POLICY_PAGES;
  const page = POLICY_PAGES[key];

  return (
    <div className="bg-white pb-24 pt-14 lg:pt-20">
      <div className="mx-auto max-w-4xl px-6 sm:px-10">
        <p className="text-[11px] font-medium tracking-[0.2em] text-[#8064F5] uppercase">
          Gleamine Information
        </p>
        <h1 className="mt-3 font-serif text-[46px] font-normal leading-tight text-[#111111] sm:text-[58px]">
          {page.title}
        </h1>
        <p className="mt-3 text-[16px] text-[#111111]/65">{page.subtitle}</p>

        <div className="mt-12 divide-y divide-[#E8E7E5] border-y border-[#E8E7E5]">
          {page.sections.map((s) => (
            <section key={s.heading} className="py-8">
              <h2 className="font-serif text-[28px] text-[#111111]">{s.heading}</h2>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#111111]/75">
                {s.body}
              </p>
            </section>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-6 text-[12px] tracking-[0.08em] uppercase">
          {Object.entries(POLICY_PAGES).map(([k, val]) => (
            <Link
              key={k}
              to={`/policy/${k}`}
              className={`underline-offset-4 hover:text-[#8064F5] hover:underline ${
                k === key ? 'font-semibold text-[#8064F5]' : 'text-[#111111]/55'
              }`}
            >
              {val.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
