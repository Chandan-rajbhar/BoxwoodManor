import React from 'react';
import { BLOG_POSTS } from '../data/mockData';
import { SafeImage } from '../components/ui/SafeImage';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';

export function BlogDetailScreen({ postId, onSelectBlog, onNavigate, onToast }) {
  const post = BLOG_POSTS.find((p) => p.id === postId) || BLOG_POSTS[0];
  const related = BLOG_POSTS.filter((p) => post.relatedIds?.includes(p.id));

  const handleShare = async (channel) => {
    const url = window.location.href;
    if (channel === 'copy') {
      try {
        await navigator.clipboard?.writeText(url);
        onToast('Article link copied!');
      } catch {
        onToast('Link ready to share!');
      }
      return;
    }
    if (channel === 'facebook') {
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
        '_blank',
        'noopener,noreferrer'
      );
      return;
    }
    if (channel === 'pinterest') {
      window.open(
        `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&description=${encodeURIComponent(post.title)}`,
        '_blank',
        'noopener,noreferrer'
      );
    }
  };

  return (
    <div className="px-page-margin pt-3 pb-6 space-y-5">
      <article className="rounded-xl bg-surface overflow-hidden shadow-card border border-border/40">
        <SafeImage src={post.image} alt={post.title} eager natural className="w-full" />
        <div className="p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <Badge tone="sage">{post.category}</Badge>
            <span className="text-body-sm text-muted">{post.readTime}</span>
          </div>

          <h1 className="font-headline text-headline-lg text-primary-dark">
            {post.title}
          </h1>

          <p className="text-body-sm text-muted">
            By <strong className="text-ink">{post.author}</strong> · {post.date}
          </p>

          <div className="pt-2 space-y-3">
            {post.paragraphs.map((para, idx) => (
              <p key={idx} className="text-body-md text-ink leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          {/* Share Buttons */}
          <div className="pt-4 mt-4 border-t border-border/70 flex items-center justify-between gap-2">
            <span className="text-label-md font-semibold text-primary-dark">
              Share this story
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleShare('copy')}
                aria-label="Copy link"
                className="h-9 px-3 rounded-full bg-surface-container text-ink text-label-sm font-medium hover:bg-border"
              >
                Copy link
              </button>
              <button
                type="button"
                onClick={() => handleShare('facebook')}
                aria-label="Share on Facebook"
                className="h-9 px-3 rounded-full bg-surface-container text-ink text-label-sm font-medium hover:bg-border"
              >
                Facebook
              </button>
              <button
                type="button"
                onClick={() => handleShare('pinterest')}
                aria-label="Pin on Pinterest"
                className="h-9 px-3 rounded-full bg-surface-container text-ink text-label-sm font-medium hover:bg-border"
              >
                Pinterest
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {related.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-headline text-headline-md text-primary-dark">
            Related Stories
          </h2>
          <div className="space-y-2.5">
            {related.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onSelectBlog(rel.id)}
                className="w-full text-left bg-surface rounded-xl p-2.5 shadow-soft border border-border/40 flex gap-3 items-center"
              >
                <SafeImage src={rel.image} alt={rel.title} className="w-16 h-16 rounded-lg shrink-0" />
                <div className="min-w-0">
                  <p className="text-[11px] text-gold font-semibold">{rel.category}</p>
                  <h3 className="font-headline text-headline-sm text-ink line-clamp-2">
                    {rel.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      <Button className="w-full" onClick={() => onNavigate('book')}>
        Inquire About Your Event Date
      </Button>
    </div>
  );
}
