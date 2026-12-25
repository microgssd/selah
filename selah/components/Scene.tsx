import type { Story } from '@/content/stories';

export default function Scene({ story, className = '' }: { story: Pick<Story, 'sky' | 'art' | 'title'>; className?: string }) {
  return (
    <svg className={`scene ${className}`} viewBox="0 0 480 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Illustration: ${story.title}`}>
      <rect width="480" height="300" fill={story.sky} />
      <g dangerouslySetInnerHTML={{ __html: story.art }} />
    </svg>
  );
}
