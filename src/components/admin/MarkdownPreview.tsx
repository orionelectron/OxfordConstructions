'use client';

export function MarkdownPreview({ content }: { content: string }) {
  if (!content.trim()) {
    return (
      <p className="text-sm text-brand-400 italic">
        Nothing to preview yet. Start typing to see your article.
      </p>
    );
  }

  const paragraphs = content
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="space-y-4">
      {paragraphs.map((para, i) => {
        const isBold = para.startsWith('**') && para.endsWith('**') && para.length > 4;
        const text = isBold ? para.replace(/^\*\*|\*\*$/g, '') : para;
        return isBold ? (
          <p key={i} className="font-bold text-brand-900 leading-relaxed">
            {text}
          </p>
        ) : (
          <p key={i} className="text-brand-700 leading-relaxed whitespace-pre-wrap">
            {text}
          </p>
        );
      })}
    </div>
  );
}
