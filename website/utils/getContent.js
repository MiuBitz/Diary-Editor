import fs from 'fs';
import path from 'path';

export function getMarkdownContent() {
  try {
    const filePath = path.join(process.cwd(), 'content', 'content.md');
    return fs.readFileSync(filePath, 'utf8');
  } catch (error) {
    console.error('Error reading content.md:', error);
    return '# Welcome to Cookie Jar Diaries';
  }
}
