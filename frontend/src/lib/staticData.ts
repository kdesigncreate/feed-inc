import articlesJson from '@/data/articles.json';
import categoriesJson from '@/data/categories.json';
import type { Article, Category } from '@/types';

export const articles = articlesJson as unknown as Article[];
export const categories = categoriesJson as unknown as Category[];
