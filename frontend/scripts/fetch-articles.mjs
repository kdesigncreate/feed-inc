// 旧サイトの公開 API から記事データを取り直す（旧サーバー稼働中のみ有効）
import { writeFileSync } from 'fs';
const API = process.env.ARTICLES_API || 'https://www.feed-inc.com/api';
const get = async (p) => {
  const r = await fetch(API + p, { headers: { Accept: 'application/json' } });
  if (!r.ok) throw new Error(`${p}: ${r.status}`);
  return r.json();
};
const articles = [];
for (let page = 1, last = 1; page <= last; page++) {
  const res = await get(`/articles?published_only=true&page=${page}`);
  articles.push(...res.data);
  last = res.last_page;
}
if (articles.length === 0) throw new Error('記事が0件のため中止');
const categories = await get('/categories');
writeFileSync('src/data/articles.json', JSON.stringify(articles, null, 2) + '\n');
writeFileSync('src/data/categories.json', JSON.stringify(categories, null, 2) + '\n');
console.log('articles:', articles.length);
