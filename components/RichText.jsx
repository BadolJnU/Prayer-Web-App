export default function RichText({ text }) {
  const paragraphs = (text || '').split(/\n{2,}/).filter(Boolean);

  if (paragraphs.length === 0) {
    return <p className="italic text-slate-500">Content coming soon.</p>;
  }

  return (
    <div>
      {paragraphs.map((para, i) => (
        <p key={i} className="mb-4 whitespace-pre-line leading-relaxed text-slate-300">
          {para}
        </p>
      ))}
    </div>
  );
}
