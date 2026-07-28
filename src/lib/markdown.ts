import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';

const contentDirectory = path.join(process.cwd(), 'content');

export interface PostData {
  slug: string;
  contentHtml?: string;
  title?: string;
  date?: string;
  author?: string;
  description?: string;
  image?: string;
  location?: string;
  tags?: string[];
  [key: string]: any;
}

export async function getPostData(type: 'events' | 'blog', slug: string): Promise<PostData> {
  const fullPath = path.join(contentDirectory, type, `${slug}.md`);
  const fileContents = fs.readFileSync(fullPath, 'utf8');

  const matterResult = matter(fileContents);

  const processedContent = await remark()
    .use(html)
    .process(matterResult.content);
  const contentHtml = processedContent.toString();

  return {
    slug,
    contentHtml,
    ...(matterResult.data as { [key: string]: any }),
  };
}

export function getAllPosts(type: 'events' | 'blog'): PostData[] {
  const dirPath = path.join(contentDirectory, type);
  if (!fs.existsSync(dirPath)) {
    return [];
  }
  
  const fileNames = fs.readdirSync(dirPath).filter(file => file.endsWith('.md'));
  
  const allPostsData = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.md$/, '');
    const fullPath = path.join(dirPath, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);

    return {
      slug,
      ...(matterResult.data as { [key: string]: any }),
    } as PostData;
  });

  return allPostsData.sort((a, b) => {
    const dateA = a.date || "";
    const dateB = b.date || "";
    if (dateA < dateB) {
      return 1;
    } else {
      return -1;
    }
  });
}
