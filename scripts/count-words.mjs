import fs from 'node:fs';
import path from 'node:path';

/**
 * 统计 Markdown 源正文有效中文汉字数（严格排除 Frontmatter、代码块、表格、URL、HTML 标签、Markdown 符号）
 */
export function countMarkdownChineseChars(raw) {
  let text = raw.replace(/\r\n/g, '\n');
  // Remove YAML frontmatter
  text = text.replace(/^---\n[\s\S]*?\n---\n?/, '');
  // Remove fenced code blocks
  text = text.replace(/```[\s\S]*?```/g, '');
  // Remove Vue/HTML script/style/custom component tags
  text = text.replace(/<script[\s\S]*?<\/script>/gi, '');
  text = text.replace(/<style[\s\S]*?<\/style>/gi, '');
  text = text.replace(/<[^>]+>/g, '');
  // Remove URLs
  text = text.replace(/https?:\/\/[^\s)\]]+/g, '');
  // Remove inline code
  text = text.replace(/`[^`]*`/g, '');
  // Keep link text, drop URL
  text = text.replace(/!\[([^\]]*)\]\([^)]*\)/g, '');
  text = text.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');

  const withTables = (text.match(/[\u4e00-\u9fff]/g) || []).length;

  // Remove markdown table lines (lines starting with |)
  const noTableText = text
    .split('\n')
    .filter((line) => !/^\s*\|/.test(line))
    .join('\n');

  const withoutTables = (noTableText.match(/[\u4e00-\u9fff]/g) || []).length;

  return { withTables, withoutTables };
}

if (process.argv[1] && process.argv[1].endsWith('count-words.mjs')) {
  const targets = process.argv.slice(2);
  if (targets.length === 0) {
    console.log('Usage: node scripts/count-words.mjs <file1.md> [file2.md ...]');
    process.exit(0);
  }
  for (const t of targets) {
    const abs = path.resolve(t);
    const raw = fs.readFileSync(abs, 'utf8');
    const res = countMarkdownChineseChars(raw);
    console.log(`${t} => 去表格有效汉字: ${res.withoutTables} | 含表格: ${res.withTables}`);
  }
}
