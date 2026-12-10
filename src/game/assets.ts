const asset = (filename: string) =>
  `${import.meta.env.BASE_URL}assets/${filename}`;

export const HERO_ART = asset('hero-shipit.webp');

export const DEMO_ART = asset('demo-day.webp');

export const LOGO_ART = asset('logo-shipit.webp');
