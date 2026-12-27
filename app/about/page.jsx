import { getAboutContent } from '@/lib/data';
import RichText from '@/components/RichText';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'About | Waikato Muslim Association',
};

export default async function AboutPage() {
  const sections = await getAboutContent();

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="mb-10 text-center text-3xl font-bold text-white">
        About the Waikato Muslim Association
      </h1>

      <div className="space-y-12">
        {sections.map((section) => (
          <section key={section.key}>
            <h2 className="mb-3 text-xl font-semibold text-emerald-400">
              {section.title}
            </h2>
            <RichText text={section.body} />
          </section>
        ))}
      </div>
    </div>
  );
}
