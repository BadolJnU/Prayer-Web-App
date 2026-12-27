import { getAboutContent } from '@/lib/data';
import { updateAboutSection } from '@/lib/actions/content';

export default async function AdminAboutPage() {
  const sections = await getAboutContent();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-white">Edit About page</h1>

      <div className="space-y-6">
        {sections.map((section) => (
          <form
            key={section.key}
            action={updateAboutSection}
            className="rounded-xl border border-slate-800 bg-slate-900/60 p-6"
          >
            <input type="hidden" name="key" value={section.key} />
            <div className="mb-4">
              <label className="mb-1 block text-sm font-medium text-slate-300">
                Section heading
              </label>
              <input
                name="title"
                required
                defaultValue={section.title}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
              />
            </div>
            <div className="mb-4">
              <label className="mb-1 block text-sm font-medium text-slate-300">Content</label>
              <textarea
                name="body"
                rows={6}
                defaultValue={section.body}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-2.5 text-white focus:border-emerald-500 focus:outline-none"
                placeholder="Separate paragraphs with a blank line."
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
            >
              Save section
            </button>
          </form>
        ))}
      </div>
    </div>
  );
}
