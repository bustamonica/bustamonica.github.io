import { createElement, type ReactNode } from 'react';

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  displayDate: string;
  summary: string;
  content: string;
  published: boolean;
}

const rawModules = import.meta.glob<string>('../posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

function formatDate(isoDate: string): string {
  const match = isoDate.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!match) return isoDate;
  const [, y, m, d] = match;
  return `${Number(m)}/${Number(d)}/${y.slice(-2)}`;
}

function parseFrontmatter(raw: string): {
  meta: Record<string, string>;
  body: string;
} {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };

  const meta: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line
      .slice(idx + 1)
      .trim()
      .replace(/^["']|["']$/g, '');
    meta[key] = val;
  }
  return { meta, body: match[2].trim() };
}

export function getPublishedPosts(): BlogPost[] {
  const posts: BlogPost[] = [];

  for (const [filePath, raw] of Object.entries(rawModules)) {
    const filename = filePath.split('/').pop() ?? '';
    if (filename.startsWith('_')) continue;

    const slug = filename.replace(/\.md$/, '');
    const { meta, body } = parseFrontmatter(raw);
    const published = meta.published !== 'false';
    if (!published) continue;

    const date = meta.date ?? '';
    posts.push({
      slug,
      title: meta.title || slug,
      date,
      displayDate: formatDate(date),
      summary: meta.summary || '',
      content: body,
      published,
    });
  }

  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getPublishedPosts().find((p) => p.slug === slug);
}

function isSafeHref(href: string): boolean {
  const trimmed = href.trim();
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('#')
  );
}

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const tokenRegex =
    /(\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const key = `${keyPrefix}-${idx++}`;
    if (match[2] && match[3]) {
      const href = match[3];
      if (isSafeHref(href)) {
        const external = href.startsWith('http');
        nodes.push(
          createElement(
            'a',
            {
              key,
              href,
              ...(external ? { target: '_blank', rel: 'noreferrer' } : {}),
            },
            match[2]
          )
        );
      } else {
        nodes.push(match[2]);
      }
    } else if (match[4]) {
      nodes.push(createElement('code', { key }, match[4]));
    } else if (match[5]) {
      nodes.push(createElement('strong', { key }, match[5]));
    } else if (match[6]) {
      nodes.push(createElement('em', { key }, match[6]));
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }
  return nodes;
}

function parseTableRow(line: string): string[] {
  const trimmed = line.trim().replace(/^\|/, '').replace(/\|$/, '');
  return trimmed.split('|').map((cell) => cell.trim());
}

function isTableSeparator(line: string): boolean {
  const cells = parseTableRow(line);
  return cells.length > 0 && cells.every((c) => /^:?-{3,}:?$/.test(c));
}

function parseTableAlignments(line: string): Array<'left' | 'center' | 'right'> {
  return parseTableRow(line).map((cell) => {
    if (cell.startsWith(':') && cell.endsWith(':')) return 'center';
    if (cell.endsWith(':')) return 'right';
    return 'left';
  });
}

export function renderMarkdown(markdown: string): ReactNode[] {
  const lines = markdown.split(/\r?\n/);
  const elements: ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (!line.trim()) {
      i++;
      continue;
    }

    if (/^---+$/.test(line.trim())) {
      elements.push(createElement('hr', { key: `b-${blockKey++}` }));
      i++;
      continue;
    }

    const imgMatch = line.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgMatch && isSafeHref(imgMatch[2])) {
      const alt = imgMatch[1];
      const src = imgMatch[2].trim();
      elements.push(
        createElement(
          'figure',
          { key: `b-${blockKey++}` },
          createElement('img', { src, alt, loading: 'lazy' }),
          alt ? createElement('figcaption', null, alt) : null
        )
      );
      i++;
      continue;
    }

    if (
      line.includes('|') &&
      i + 1 < lines.length &&
      isTableSeparator(lines[i + 1])
    ) {
      const headers = parseTableRow(line);
      const alignments = parseTableAlignments(lines[i + 1]);
      i += 2;
      const bodyRows: string[][] = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes('|')) {
        bodyRows.push(parseTableRow(lines[i]));
        i++;
      }
      const keyBase = `tbl-${blockKey++}`;
      elements.push(
        createElement(
          'div',
          { key: keyBase, className: 'table-wrap' },
          createElement(
            'table',
            null,
            createElement(
              'thead',
              null,
              createElement(
                'tr',
                null,
                headers.map((h, colIdx) =>
                  createElement(
                    'th',
                    {
                      key: `${keyBase}-h-${colIdx}`,
                      style: { textAlign: alignments[colIdx] ?? 'left' },
                    },
                    renderInline(h, `${keyBase}-hi-${colIdx}`)
                  )
                )
              )
            ),
            createElement(
              'tbody',
              null,
              bodyRows.map((row, rowIdx) =>
                createElement(
                  'tr',
                  { key: `${keyBase}-r-${rowIdx}` },
                  headers.map((_, colIdx) =>
                    createElement(
                      'td',
                      {
                        key: `${keyBase}-c-${rowIdx}-${colIdx}`,
                        style: { textAlign: alignments[colIdx] ?? 'left' },
                      },
                      renderInline(
                        row[colIdx] ?? '',
                        `${keyBase}-ci-${rowIdx}-${colIdx}`
                      )
                    )
                  )
                )
              )
            )
          )
        )
      );
      continue;
    }

    if (line.startsWith('```')) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      elements.push(
        createElement(
          'pre',
          { key: `b-${blockKey++}` },
          createElement('code', null, codeLines.join('\n'))
        )
      );
      continue;
    }

    if (line.startsWith('### ')) {
      elements.push(
        createElement(
          'h3',
          { key: `b-${blockKey++}` },
          renderInline(line.slice(4), `h3-${blockKey}`)
        )
      );
      i++;
      continue;
    }

    if (line.startsWith('## ')) {
      elements.push(
        createElement(
          'h2',
          { key: `b-${blockKey++}` },
          renderInline(line.slice(3), `h2-${blockKey}`)
        )
      );
      i++;
      continue;
    }

    if (line.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].startsWith('> ')) {
        quoteLines.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        createElement(
          'blockquote',
          { key: `b-${blockKey++}` },
          renderInline(quoteLines.join(' '), `bq-${blockKey}`)
        )
      );
      continue;
    }

    if (/^[-*]\s+/.test(line)) {
      const items: ReactNode[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        const text = lines[i].replace(/^[-*]\s+/, '');
        items.push(
          createElement('li', { key: `li-${i}` }, renderInline(text, `li-${i}`))
        );
        i++;
      }
      elements.push(createElement('ul', { key: `b-${blockKey++}` }, items));
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: ReactNode[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        const text = lines[i].replace(/^\d+\.\s+/, '');
        items.push(
          createElement('li', { key: `oli-${i}` }, renderInline(text, `oli-${i}`))
        );
        i++;
      }
      elements.push(createElement('ol', { key: `b-${blockKey++}` }, items));
      continue;
    }

    const paraLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].startsWith('```') &&
      !lines[i].startsWith('## ') &&
      !lines[i].startsWith('### ') &&
      !lines[i].startsWith('> ') &&
      !/^---+$/.test(lines[i].trim()) &&
      !/^!\[[^\]]*\]\([^)]+\)$/.test(lines[i].trim()) &&
      !(lines[i].includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1])) &&
      !/^[-*]\s+/.test(lines[i]) &&
      !/^\d+\.\s+/.test(lines[i])
    ) {
      paraLines.push(lines[i]);
      i++;
    }
    elements.push(
      createElement(
        'p',
        { key: `b-${blockKey++}` },
        renderInline(paraLines.join(' '), `p-${blockKey}`)
      )
    );
  }

  return elements;
}
