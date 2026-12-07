import type { RankingPage } from './data';
import pool from '../../data/webhard-pool.json';

const normalize = (value: string) => value.normalize('NFKC').replace(/\s+/g, '').toLowerCase();
const blocked = pool.blocked.map(normalize);
const blockedDomains = ['me2disk.com', 'filecast.co.kr', 'fileis.com', 'applefile.com', 'smartfile.co.kr', 'pdpop.com', 'ggulfile.com', 'tple.co.kr'];
const shortNames = blocked.filter(name => name.length <= 2).map(name => new RegExp(`(?<![가-힣])${name}(?![가-힣])`));
const longNames = blocked.filter(name => name.length > 2);
export function applyVisibility(pages: RankingPage[]): RankingPage[] {
  return pages.map(p => {
    const rows = p.rows.filter(row => {
      const raw = [row.name, row.note, row.sourceUrl, row.image, row.imageSource].join(' ').normalize('NFKC').toLowerCase();
      const text = normalize(raw);
      return ![...longNames, ...blockedDomains].some(name => text.includes(name)) && !shortNames.some(re => re.test(raw));
    });
    return rows.length === p.rows.length ? p : { ...p, rows: rows.map((r, i) => ({ ...r, rank: i + 1, change: undefined })) };
  });
}
