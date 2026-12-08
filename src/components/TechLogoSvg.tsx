import type { TechIconId } from '../data/technologies';

interface TechLogoSvgProps {
  id: TechIconId;
  className?: string;
}

export default function TechLogoSvg({ id, className }: TechLogoSvgProps) {
  const cls = className ? `tech-svg ${className}` : 'tech-svg';

  switch (id) {
    case 'astro':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M8.3 17.4c-.9-.8-1.1-2.5-.8-3.8.6.8 1.5 1 2.4 1.2 1.4.2 2.9 0 3.9-.6.1.9.1 1.9-.5 2.7-.5.7-1.3 1-2.1 1.3-.9.3-1.6.7-2 1.4-.3-.7-.5-1.5-.9-2.2Zm-3.6-2.9L8.9 3.2c.2-.5.6-.8 1.1-.8h4c.5 0 .9.3 1.1.8l4.2 11.3c-1.4-.8-3-1.2-4.6-1.4l-2-6a.4.4 0 0 0-.8 0l-2 6c-1.7.2-3.3.6-5.2 1.4Z" />
        </svg>
      );

    case 'react':
    case 'react-native':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );

    case 'typescript':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="2" stroke="currentColor" strokeWidth="1.7" />
          <path
            d="M6.2 11.4h5M8.7 11.4v6.8M17.8 12.2c-.6-.6-1.4-.9-2.3-.9-1.2 0-2 .6-2 1.5 0 1 .9 1.4 2.1 1.7 1.3.3 2.4.7 2.4 2 0 1.2-1 2-2.6 2-1.2 0-2.2-.4-2.9-1.1"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'nextjs':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <circle cx="12" cy="12" r="9.2" />
          <path d="M8.8 16V8.2l8.5 10.6M15.4 8.2v4.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'tailwind':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C13.4 10.86 14.55 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.6 7.14 14.45 6 12 6Zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.4 16.86 9.55 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.6 13.14 9.45 12 7 12Z" />
        </svg>
      );

    case 'vite':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M21 4.5 12 20.5 3 4.5l9 2 9-2Z" strokeLinejoin="round" />
          <path d="m14.2 3.2-4 6.2h3.1l-1.5 5 4.9-6.6h-3.1l.6-4.6Z" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'nodejs':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
          <path d="M12 2.5 20.2 7.2v9.6L12 21.5l-8.2-4.7V7.2L12 2.5Z" strokeLinejoin="round" />
          <path d="M9.5 15.2V9l5 6.2V9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'python':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M11.8 3C8.5 3 8.8 4.4 8.8 4.4v1.9h3.2v.7H6.6S4 6.7 4 10c0 3.3 2.3 3.2 2.3 3.2h1.3v-1.8s-.1-2.3 2.3-2.3h3.9s2.2 0 2.2-2.1V4.8S16.3 3 11.8 3Z" />
          <path d="M12.2 21c3.3 0 3-1.4 3-1.4v-1.9H12v-.7h5.4s2.6.3 2.6-3c0-3.3-2.3-3.2-2.3-3.2h-1.3v1.8s.1 2.3-2.3 2.3h-3.9s-2.2 0-2.2 2.1v2.2S7.7 21 12.2 21Z" />
          <circle cx="10.2" cy="4.9" r=".7" fill="currentColor" stroke="none" />
          <circle cx="13.8" cy="19.1" r=".7" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'express':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
          <path d="M3.5 15.2c1.2 1.2 3.3 1.2 4.6-.1l.4-.5M8.5 11.8c0-2-1.4-3.3-3.2-3.3S2 10 2 12s1.4 3.5 3.3 3.5M3 12h5.2M13 8.6l7 7.6M20 8.6l-7 7.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'graphql':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
          <polygon points="12,3 19.8,7.5 19.8,16.5 12,21 4.2,16.5 4.2,7.5" />
          <polygon points="12,3 19.8,16.5 4.2,16.5" />
          <circle cx="12" cy="3" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="19.8" cy="7.5" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="19.8" cy="16.5" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="12" cy="21" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="4.2" cy="16.5" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="4.2" cy="7.5" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'rest':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M8 5.5c-1.5 0-2 .9-2 2.2v2.4c0 1-.8 1.9-1.8 1.9 1 0 1.8.9 1.8 1.9v2.4c0 1.3.5 2.2 2 2.2M16 5.5c1.5 0 2 .9 2 2.2v2.4c0 1 .8 1.9 1.8 1.9-1 0-1.8.9-1.8 1.9v2.4c0 1.3-.5 2.2-2 2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9.5" cy="12" r="1" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="12" r="1" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'webhooks':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
          <path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'flutter':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14.3 2.5 4.8 12l2.9 2.9L20.1 2.5h-5.8Zm0 9-5.1 5.1 5.1 4.9h5.8l-5.1-4.9 5.1-5.1h-5.8Z" />
        </svg>
      );

    case 'swift':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19.8 15.6c.9-2.8-.1-6.5-2.9-9.7 1.4 2.8.8 5.9-.9 7.8-2.8-1.7-6-4.6-8.4-7.4 1.6 2.7 3.9 5.6 6.2 7.8-2.6-.7-5.6-2.2-8.3-4.6 1.9 2.7 4.7 5.2 8 6.4-2.2 1.2-5.3 1.4-8.5.1 2.9 2.5 7 3.6 10.7 2.5 1.3-.4 2.5-1.1 3.3-1.9.8.6 1.5 1.3 1.9 2 .6-1 .2-2.2-1.1-3Z" />
        </svg>
      );

    case 'kotlin':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M3.5 3.5h17l-8.5 8.5 8.5 8.5h-17v-17Z" />
        </svg>
      );

    case 'expo':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
          <path d="M4.2 18.2c2.1-4.8 5-10.8 7.8-12.4 2.8 1.6 5.7 7.6 7.8 12.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'pwa':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
          <rect x="6" y="2.8" width="12" height="18.4" rx="2.2" />
          <path d="M9.5 10.5 12 13l2.5-2.5M12 7.5V13M10 17.5h4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'postgresql':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" aria-hidden="true">
          <path d="M16.8 6.4C15.5 4.7 13.7 4 12 4c-3.5 0-6 2.5-6 6 0 2.1.8 4.4 2.5 5.4v3c0 1.1.9 1.9 2 1.9 1 0 1.7-.7 1.8-1.7.3-2.5.4-4.7 2.2-5.4 2.2-.8 3.5-2.8 3.5-5 0-.7-.4-1.3-1.2-1.8Z" strokeLinejoin="round" />
          <path d="M16.3 13.2c1.2 1 2 2.8 1.4 4.4-.4 1-1.3 1.4-2.1 1.1M10.2 9.4h.01M14 9.4h.01" strokeLinecap="round" />
        </svg>
      );

    case 'mysql':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7.2" ry="2.7" />
          <path d="M4.8 6.2v5.4c0 1.5 3.2 2.7 7.2 2.7s7.2-1.2 7.2-2.7V6.2" />
          <path d="M4.8 11.6v5.4c0 1.5 3.2 2.7 7.2 2.7s7.2-1.2 7.2-2.7v-5.4" />
        </svg>
      );

    case 'mongodb':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.3 2.5c-.2.5-.6 1-1.1 1.5C8.5 6.4 7.2 9.2 7.2 12.4c0 3.2 1.6 5.8 4.2 7.5l.2 1.9h1l.2-1.9c2.5-1.7 4-4.3 4-7.5 0-3.4-1.5-6.2-4.5-9.9Zm-.3 15.9V7.8c1.7 2 2.6 4.1 2.6 6.2 0 1.8-.9 3.4-2.6 4.4Z" />
        </svg>
      );

    case 'redis':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" aria-hidden="true">
          <path d="M12 4 20 7.6 12 11.2 4 7.6 12 4Z" strokeLinejoin="round" />
          <path d="m4 11.8 8 3.6 8-3.6M4 16l8 3.6 8-3.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'r2':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M6.5 18.5h11a4 4 0 0 0 .8-7.9A5.5 5.5 0 0 0 7.5 9.2a4.5 4.5 0 0 0-1 9.3Z" strokeLinejoin="round" />
          <path d="M9.5 13.5h5M12 11v5" strokeLinecap="round" />
        </svg>
      );

    case 'prisma':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
          <path d="M12.6 3.2 4.4 16.4l7.8 4.4 7.4-3.3-7-14.3Z" strokeLinejoin="round" />
          <path d="M12.6 3.2v17.6" />
        </svg>
      );

    case 'cloudflare':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.6 11.8h-.5c-.4-2.5-2.5-4.3-5.1-4.3-2.2 0-4.1 1.4-4.9 3.4-.5-.3-1-.5-1.6-.5-1.7 0-3 1.3-3 3v.3C2.1 14 1.2 15.1 1.2 16.5c0 1.6 1.3 2.8 2.9 2.8h14.5c2 0 3.6-1.6 3.6-3.7 0-2-1.6-3.8-3.6-3.8Z" />
        </svg>
      );

    case 'aws':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
          <path d="M5.5 11.5 7 6.8l1.5 4.7M6 10.2h2M10.2 6.8l1 4.7 1-3.4 1 3.4 1-4.7M17.8 7.6c-.4-.5-1-.8-1.7-.8-.8 0-1.4.4-1.4 1.1 0 .7.6 1 1.5 1.3.9.2 1.6.5 1.6 1.3 0 .8-.7 1.3-1.7 1.3-.8 0-1.4-.3-1.9-.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4.2 15.6c4.3 2.7 10.2 2.9 14.8.4M17.2 14.8l2.5 1.1-.8 2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'docker':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M4.5 12h13.8c1.4 0 2.5-.6 3.2-1.7-.7-.8-1.8-.9-2.5-.4-.1-1-.6-1.8-1.4-2.2-.8.8-1 2-.5 3M2.8 12.2c0 4.3 3.2 7.3 8.1 7.3 4.8 0 8.5-2.6 9.5-7.1H2.8Z" strokeLinejoin="round" />
          <path d="M6.5 9.2h2.2V12H6.5zM9.4 9.2h2.2V12H9.4zM12.3 9.2h2.2V12h-2.2zM9.4 6.4h2.2v2.8H9.4z" />
        </svg>
      );

    case 'github-actions':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.4a9.6 9.6 0 0 0-3 18.7c.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.1-3.3-1.1-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.5-1.1-4.5-4.9 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.7 0 3.8-2.3 4.6-4.5 4.9.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A9.6 9.6 0 0 0 12 2.4Z" />
        </svg>
      );

    case 'nginx':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
          <path d="M12 2.5 20.2 7.2v9.6L12 21.5l-8.2-4.7V7.2L12 2.5Z" strokeLinejoin="round" />
          <path d="M9 15.8V8.2l6 7.6V8.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'vercel':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 4 21 19.5H3L12 4Z" />
        </svg>
      );

    case 'shopify':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M5.5 7.5h13l1.2 12.2-15.4.8L5.5 7.5Z" strokeLinejoin="round" />
          <path d="M9 7.5V6a3 3 0 0 1 6 0v1.5M13.6 11.4c-.5-.5-1.1-.7-1.8-.7-1 0-1.6.5-1.6 1.2 0 .8.8 1 1.7 1.3 1 .3 1.7.6 1.7 1.5s-.8 1.5-1.9 1.5c-.8 0-1.5-.3-2-.8" strokeLinecap="round" />
        </svg>
      );

    case 'woocommerce':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
          <rect x="2.8" y="5" width="18.4" height="11.5" rx="2.5" />
          <path d="m8 16.5-1.5 3 4.2-3M6.2 9.2l1.2 4 1.3-3 1.3 3 1.2-4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="14.2" cy="11.2" r="1.5" />
          <circle cx="18" cy="11.2" r="1.5" />
        </svg>
      );

    case 'stripe':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M11.2 9.4c0-.9.7-1.2 1.8-1.2 1.6 0 3.6.5 5.2 1.4V5c-1.7-.7-3.5-1-5.2-1-4.2 0-7 2.2-7 5.8 0 5.7 7.8 4.8 7.8 7.2 0 1-.9 1.4-2.1 1.4-1.8 0-4.1-.8-5.9-1.8v4.7c2 .9 4 1.3 5.9 1.3 4.3 0 7.3-2.1 7.3-5.8 0-6.2-7.8-5.1-7.8-7.4Z" />
        </svg>
      );

    case 'razorpay':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="m14.8 3.2-5 17.6h3.6l5-17.6h-3.6ZM9.7 9.4 5.4 20.8H9l4.3-11.4H9.7Z" />
        </svg>
      );

    case 'erp':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
          <rect x="3.5" y="4" width="6.5" height="6.5" rx="1" />
          <rect x="14" y="4" width="6.5" height="6.5" rx="1" />
          <rect x="8.8" y="13.5" width="6.5" height="6.5" rx="1" />
          <path d="M10 7.2h4M6.8 10.5v2.2h2M17.2 10.5v2.2h-2" strokeLinecap="round" />
        </svg>
      );

    case 'whatsapp':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
          <path d="M12 3.2a8.6 8.6 0 0 0-7.5 12.8L3.4 20.6l4.7-1.1A8.6 8.6 0 1 0 12 3.2Z" strokeLinejoin="round" />
          <path d="M9.4 9.1c.2-.4.5-.4.8-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.7l-.5.6c.6 1 1.4 1.8 2.4 2.4l.6-.5c.2-.1.5-.2.7-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3 0 .6-.4.8-.6.3-1.8.6-3.7-.3-1.9-.9-3.6-2.6-4.5-4.5-.9-1.9-.6-3.1-.3-3.7Z" strokeLinejoin="round" />
        </svg>
      );

    case 'git':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="m11.3 3.2-8.1 8.1a1 1 0 0 0 0 1.4l8.1 8.1a1 1 0 0 0 1.4 0l8.1-8.1a1 1 0 0 0 0-1.4l-8.1-8.1a1 1 0 0 0-1.4 0Z" />
          <path d="M9.5 6.8 14 11.3M11.5 9v6.2M14 11.3v2" strokeLinecap="round" />
          <circle cx="11.5" cy="9" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="11.5" cy="15.4" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="14.5" cy="13.5" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      );

    case 'playwright':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
          <rect x="3" y="4.5" width="18" height="15" rx="2" />
          <path d="M3 8.5h18M9 14l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'lighthouse':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
          <path d="M10.5 7h3l1.3 13H9.2L10.5 7ZM9 7h6l-3-3.8L9 7ZM6.5 20h11M4.5 9.5l3-.8M19.5 9.5l-3-.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'openai':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="3.2" />
          <path d="M12 3.2v4.2M12 16.6v4.2M4.4 7.6l3.6 2.1M16 14.3l3.6 2.1M19.6 7.6 16 9.7M8 14.3l-3.6 2.1" strokeLinecap="round" />
        </svg>
      );

    case 'claude':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
          <path d="M12 3.5v17M3.5 12h17M6 6l12 12M18 6 6 12" strokeLinecap="round" />
        </svg>
      );

    case 'gemini':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
          <path d="M12 3c1.2 4.8 4.2 7.8 9 9-4.8 1.2-7.8 4.2-9 9-1.2-4.8-4.2-7.8-9-9 4.8-1.2 7.8-4.2 9-9Z" strokeLinejoin="round" />
        </svg>
      );

    case 'cuda':
    case 'nemo':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" rx="1.8" />
          <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" strokeLinecap="round" />
        </svg>
      );

    case 'n8n':
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
          <circle cx="5.5" cy="12" r="2.3" />
          <circle cx="12" cy="6.5" r="2.3" />
          <circle cx="18.5" cy="12" r="2.3" />
          <circle cx="12" cy="17.5" r="2.3" />
          <path d="m7.5 10.7 2.7-2.6M13.8 8.1l2.7 2.6M7.5 13.3l2.7 2.6M13.8 15.9l2.7-2.6" strokeLinecap="round" />
        </svg>
      );
  }
}
