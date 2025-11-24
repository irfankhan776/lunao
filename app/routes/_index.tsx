import { json, type MetaFunction } from '@remix-run/cloudflare';
import { LandingPage } from '~/components/landing/LandingPage';

export const meta: MetaFunction = () => {
  return [
    { title: 'Lunao - Private AI Coding Assistant' },
    { name: 'description', content: 'The AI Coding Assistant created by the Lunao Team for true Vibe Coders. 100% Private. Never trained on your data.' }
  ];
};

export const loader = () => json({});

export default function Index() {
  return <LandingPage />;
}
