import Image from 'next/image';
import { LINKEDIN_URL } from '../lib/constants';

const services = [
  {
    title: 'AI search and brand visibility',
    desc: 'We track how ChatGPT, Perplexity and Gemini describe your brand, fix the pages behind their mistakes, and work on how often you come up in AI answers and in Google.',
  },
  {
    title: 'Growth and ad automation',
    desc: 'AI-generated video ads, placement at scale, and conversion tracking that shows which ones bring in customers.',
  },
  {
    title: 'Outreach and business development',
    desc: 'We find prospects that fit, automate personalized outreach, and build the pipeline from first message to closed deal.',
  },
  {
    title: 'Data and workflow automation',
    desc: 'Data pipelines, dashboards and n8n workflows that replace manual reporting and give your team numbers it can act on.',
  },
];

const products = [
  {
    name: 'GeoGrade',
    url: 'https://geograde.ai',
    domain: 'geograde.ai',
    image: '/images/product-geograde.jpg',
    desc: 'Shows local businesses whether AI assistants recommend them or a competitor.',
  },
  {
    name: 'Paper Rich',
    url: 'https://paperrich.app',
    domain: 'paperrich.app',
    image: '/images/product-paperrich.jpg',
    desc: 'Checks whether an investment really made you money once inflation is counted.',
  },
];

const faqItems = [
  {
    question: 'What does Skynex Digital do?',
    answer: 'Skynex Digital is a growth consultancy in Vancouver, BC. We work on four things: AI search visibility, ad automation, outreach, and data and workflow automation. We also build and run our own software products.',
  },
  {
    question: 'What kind of businesses do you work with?',
    answer: 'Businesses of all sizes, from local companies and consumer brands to larger organizations that want to automate manual work or understand how AI describes them.',
  },
  {
    question: 'What is GEO (Generative Engine Optimization)?',
    answer: 'GEO is the work of getting a business mentioned, and described correctly, when people ask AI assistants like ChatGPT, Perplexity and Google Gemini for a recommendation. SEO helps a website rank in a list of search results. GEO helps the business get named in the answer itself.',
  },
  {
    question: 'How is GeoGrade related to Skynex Digital?',
    answer: 'GeoGrade is a product we built and run. It measures how often AI assistants recommend a local business. You can use it on its own, or work with us directly on the wider picture.',
  },
];

const textLinkClass =
  'text-zinc-900 underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900 transition-colors';
const h2Class = 'text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 text-balance';

export default function Home() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="container-page pt-32 pb-20 sm:pt-44 sm:pb-28 grid md:grid-cols-[1.7fr_1fr] gap-12 items-center">
        <div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900 leading-[1.1] text-balance">
            We build the AI tools and automations that help businesses grow.
          </h1>
          <p className="mt-6 text-lg text-zinc-600 max-w-xl leading-relaxed">
            Skynex Digital is a growth consultancy in Vancouver, BC. We help companies get found in
            AI search, automate their marketing, and put their data to use. We also make products of our own.
          </p>
          <div className="mt-9 flex items-center gap-6">
            <a
              href="#contact"
              className="inline-flex items-center px-5 py-3 text-[15px] font-medium text-white bg-zinc-900 rounded-lg hover:bg-zinc-700 transition-colors duration-200"
            >
              Get in touch
            </a>
            <a href="#products" className={`text-[15px] ${textLinkClass}`}>
              See our products
            </a>
          </div>
        </div>

        {/* The logo file has empty space at the bottom, so the box crops it */}
        <div className="hidden md:block relative w-full max-w-[300px] aspect-[5/4] ml-auto overflow-hidden">
          <Image
            src="/images/SKYNEX_500_BLUE.png"
            alt="Skynex logo"
            fill
            priority
            sizes="300px"
            className="object-cover object-top"
          />
        </div>
      </section>

      {/* ── Services ── */}
      <section id="services" className="scroll-mt-16 border-t border-zinc-100">
        <div className="container-page py-20 sm:py-24">
          <h2 className={h2Class}>What we do</h2>
          <div className="mt-10 grid sm:grid-cols-2 gap-x-16 gap-y-10">
            {services.map((svc) => (
              <div key={svc.title}>
                <h3 className="text-lg font-semibold text-zinc-900">{svc.title}</h3>
                <p className="mt-2 text-[15px] text-zinc-600 leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Products ── */}
      <section id="products" className="scroll-mt-16 bg-zinc-50 border-y border-zinc-100">
        <div className="container-page py-20 sm:py-24">
          <h2 className={h2Class}>Products we’ve built</h2>
          <div className="mt-10 grid md:grid-cols-2 gap-x-10 gap-y-14">
            {products.map((product) => (
              <a key={product.name} href={product.url} target="_blank" rel="noopener noreferrer" className="group block">
                <Image
                  src={product.image}
                  alt={`${product.name} homepage`}
                  width={1280}
                  height={800}
                  sizes="(min-width: 768px) 470px, 100vw"
                  className="w-full h-auto rounded-lg border border-zinc-200"
                />
                <h3 className="mt-5 text-lg font-semibold text-zinc-900">{product.name}</h3>
                <p className="mt-1 text-[15px] text-zinc-600 leading-relaxed">{product.desc}</p>
                <p className="mt-3 text-[15px]">
                  <span className="text-zinc-900 underline decoration-zinc-300 underline-offset-4 group-hover:decoration-zinc-900 transition-colors">
                    {product.domain}
                  </span>
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="container-page py-20 sm:py-24 grid lg:grid-cols-[1fr_2fr] gap-8">
        <h2 className={h2Class}>Common questions</h2>
        <div className="divide-y divide-zinc-200">
          {faqItems.map((item) => (
            <details key={item.question} className="group py-5 first:pt-1">
              <summary className="flex items-center justify-between cursor-pointer font-medium text-zinc-900 hover:text-zinc-600 transition-colors list-none [&::-webkit-details-marker]:hidden">
                {item.question}
                <svg aria-hidden="true" className="w-4 h-4 text-zinc-500 group-open:rotate-45 transition-transform duration-200 shrink-0 ml-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </summary>
              <p className="mt-3 text-[15px] text-zinc-600 leading-relaxed pr-8">{item.answer}</p>
            </details>
          ))}
        </div>

        {/* Same questions as structured data, for search engines and AI assistants */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqItems.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: { '@type': 'Answer', text: item.answer },
              })),
            }),
          }}
        />
      </section>

      {/* ── About + Contact ── */}
      <section id="contact" className="scroll-mt-16 bg-zinc-50 border-t border-zinc-100">
        <div className="container-page py-20 sm:py-24 grid lg:grid-cols-2 gap-14 lg:gap-16">
          <div>
            <h2 className={h2Class}>Tell us what you’re working on</h2>
            <p className="mt-6 text-lg">
              <a href="mailto:hello@skynexdigital.com" className={textLinkClass}>
                hello@skynexdigital.com
              </a>
            </p>
            <p className="mt-3 text-[15px]">
              <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
                Skynex Digital on LinkedIn
              </a>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6">
            <Image
              src="/images/hao-li.png"
              alt="Hao Li"
              width={96}
              height={96}
              className="w-24 h-24 shrink-0 rounded-full bg-zinc-200 object-cover"
            />
            <div>
              <h3 className="text-lg font-semibold text-zinc-900">Hao Li, founder</h3>
              <p className="mt-2 text-[15px] text-zinc-600 leading-relaxed">
                Hao started Skynex Digital in Vancouver to build practical AI and data tools for
                businesses.
              </p>
              <p className="mt-3 text-[15px]">
                <a href="https://haoli.ai" target="_blank" rel="noopener noreferrer" className={textLinkClass}>
                  More about Hao
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
