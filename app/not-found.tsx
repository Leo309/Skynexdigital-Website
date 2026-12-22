import Link from 'next/link';

export const metadata = {
  // The root layout's title template adds the company name
  title: 'Page Not Found',
  description: 'The page you are looking for does not exist.',
};

export default function NotFound() {
  return (
    <section className="container-page pt-40 pb-24">
      <p className="text-sm text-zinc-500 tracking-wide">404</p>
      <h1 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900">
        Page not found
      </h1>
      <p className="mt-6 text-lg text-zinc-500 max-w-xl leading-relaxed">
        This page may have moved or no longer exists.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-zinc-900 rounded-lg hover:bg-zinc-700 transition-colors duration-200"
      >
        Back to home
      </Link>
    </section>
  );
}
