export type PortfolioItem = {
  id: number;
  title: string;
  category: 'Brand Film' | 'Commercial' | 'Documentary' | 'Music Video';
  thumbnail: string;
  description: string;
  videoUrl: string;
};

export const categories = ['All', 'Brand Film', 'Commercial', 'Documentary', 'Music Video'] as const;

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: 'AETHER AUTOMOTIVE / Launch Film',
    category: 'Commercial',
    thumbnail: 'https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1200&q=80',
    description: '프리미엄 전기차 브랜드 런칭 캠페인 메인 필름.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  },
  {
    id: 2,
    title: 'LUXE HOTEL / Brand Narrative',
    category: 'Brand Film',
    thumbnail: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?auto=format&fit=crop&w=1200&q=80',
    description: '공간의 감성을 cinematic하게 담아낸 브랜디드 필름.',
    videoUrl: 'https://www.youtube.com/embed/aqz-KE-bpKQ',
  },
  {
    id: 3,
    title: 'FOUNDERS / Inside Story',
    category: 'Documentary',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80',
    description: '스타트업 창업자의 여정을 기록한 다큐멘터리.',
    videoUrl: 'https://www.youtube.com/embed/ysz5S6PUM-U',
  },
  {
    id: 4,
    title: 'NEON PULSE / Live Session',
    category: 'Music Video',
    thumbnail: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=80',
    description: '아티스트의 에너지를 담은 퍼포먼스 기반 뮤직비디오.',
    videoUrl: 'https://www.youtube.com/embed/oHg5SJYRHA0',
  },
  {
    id: 5,
    title: 'SOLARIS TECH / Product Story',
    category: 'Commercial',
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
    description: '기술과 사용자 경험을 연결하는 제품 홍보 영상.',
    videoUrl: 'https://www.youtube.com/embed/kXYiU_JCYtU',
  },
  {
    id: 6,
    title: 'MONO GALLERY / Exhibition Film',
    category: 'Brand Film',
    thumbnail: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80',
    description: '전시 공간 무드와 작가의 메시지를 담은 아트 필름.',
    videoUrl: 'https://www.youtube.com/embed/jNQXAC9IVRw',
  },
];
