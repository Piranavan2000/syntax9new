export interface HeroSlide {
  id: string;
  image: string; // URL or /public-relative path
  title: string;
  subtitle?: string;
}

// Replace these with your own brand visuals (put files in /public/hero and point to "/hero/filename.jpg")
export const heroSlides: HeroSlide[] = [
  {
    id: 's9-hero-1',
    image: 'https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Cinematic Engineering',
    subtitle: 'Elegance • Performance • Craft'
  },
  {
    id: 's9-hero-2',
    image: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'AI + Web Innovation',
    subtitle: 'Intelligence at Product Speed'
  },
  {
    id: 's9-hero-3',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    title: 'Future-forward Interfaces',
    subtitle: 'Minimal • Apple-inspired • Human'
  }
];