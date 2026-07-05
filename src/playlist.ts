import type { Channel } from './types';

const attributePattern = /([a-zA-Z0-9-]+)="([^"]*)"/g;

export function parseM3u(content: string): Channel[] {
  const lines = content
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const channels: Channel[] = [];
  let pendingMetadata: Record<string, string> = {};
  let pendingName = 'Untitled channel';

  for (const line of lines) {
    if (line.startsWith('#EXTINF')) {
      pendingMetadata = parseAttributes(line);
      const titleParts = line.split(',');
      pendingName =
        titleParts[titleParts.length - 1]?.trim() || pendingMetadata['tvg-name'] || pendingName;
      continue;
    }

    if (line.startsWith('#')) {
      continue;
    }

    channels.push({
      id: slugify(`${pendingMetadata['tvg-id'] || pendingName}-${channels.length}`),
      name: pendingMetadata['tvg-name'] || pendingName,
      group: pendingMetadata['group-title'] || 'Ungrouped',
      logoUrl: pendingMetadata['tvg-logo'],
      streamUrl: line,
    });

    pendingMetadata = {};
    pendingName = 'Untitled channel';
  }

  return channels;
}

function parseAttributes(line: string) {
  const attributes: Record<string, string> = {};
  let match: RegExpExecArray | null;

  while ((match = attributePattern.exec(line)) !== null) {
    attributes[match[1]] = match[2];
  }

  return attributes;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
