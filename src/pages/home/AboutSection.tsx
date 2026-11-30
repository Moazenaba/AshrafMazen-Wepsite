// Home page: About the sheikh, at the foot of the page. First paragraph always shown, the rest behind «اقرأ النبذة كاملة».
import React from 'react';
import { bandHeading } from './Panel';
import { SHEIKH_BIO, SHEIKH_BIO_TITLE } from './sheikhBio';

const paragraph = 'font-amiri text-xl sm:text-2xl leading-[2.1] text-justify text-stone-800 dark:text-stone-200';

export const AboutSection = () => {
  const [first, ...rest] = SHEIKH_BIO;
  return (
    <section id="about" data-reveal aria-labelledby="about-heading" className="defer-render rounded-xl bg-white dark:bg-stone-800 overflow-hidden">
      <h2 id="about-heading" className={`${bandHeading} text-center`}>
        عن الشيخ
      </h2>
      <div className="px-6 py-8 sm:px-12 sm:py-10">
        <div className="max-w-3xl mx-auto space-y-5">
          <h3 className="font-amiri text-2xl sm:text-3xl font-bold text-center text-emerald-900 dark:text-emerald-300">{SHEIKH_BIO_TITLE}</h3>
          <p className={paragraph}>{first}</p>
          <details className="group">
            <summary className="mx-auto flex w-fit cursor-pointer list-none items-center gap-2 rounded-xl px-4 min-h-11 font-semibold text-emerald-800 hover:bg-emerald-50 dark:text-emerald-300 dark:hover:bg-emerald-950/40 [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">اقرأ النبذة كاملة</span>
              <span className="hidden group-open:inline">إخفاء بقية النبذة</span>
            </summary>
            <div className="mt-5 space-y-5">
              {rest.map((text) => (
                <p key={text.slice(0, 24)} className={paragraph}>
                  {text}
                </p>
              ))}
            </div>
          </details>
        </div>
      </div>
    </section>
  );
};
