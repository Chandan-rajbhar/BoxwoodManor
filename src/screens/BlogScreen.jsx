import React, { useState } from 'react';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/mockData';
import { SafeImage } from '../components/ui/SafeImage';
import { Badge } from '../components/ui/Badge';

export function BlogScreen({ onSelectBlog }) {
  const [category, setCategory] = useState('All');

  const filtered =
    category === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === category);

  return (
    <div className="px-page-margin pt-3 pb-6 space-y-4">
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {BLOG_CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`h-9 px-4 rounded-full text-label-md shrink-0 transition-colors ${
                active
                  ? 'bg-primary text-on-primary font-semibold shadow-soft'
                  : 'bg-surface text-muted border border-border hover:bg-surface-container'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="tablet-two-col">
        {filtered.map((post) => (
          <article
            key={post.id}
            className="rounded-xl bg-surface overflow-hidden shadow-card border border-border/40 flex flex-col"
          >
            <button
              type="button"
              onClick={() => onSelectBlog(post.id)}
              className="block w-full text-left"
            >
              <SafeImage src={post.image} alt={post.title} natural className="w-full" />
            </button>
            <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="sage">{post.category}</Badge>
                  <span className="text-[11px] text-muted">{post.date}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectBlog(post.id)}
                  className="text-left"
                >
                  <h2 className="font-headline text-headline-sm text-primary-dark hover:underline">
                    {post.title}
                  </h2>
                </button>
                <p className="text-body-sm text-muted line-clamp-2">{post.excerpt}</p>
              </div>
              <button
                type="button"
                onClick={() => onSelectBlog(post.id)}
                className="pt-2 inline-flex items-center gap-1 text-label-md font-semibold text-primary-dark"
              >
                <span>Read article</span>
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
