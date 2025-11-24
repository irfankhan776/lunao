import { json, type MetaFunction } from '@remix-run/cloudflare';
import { ClientOnly } from 'remix-utils/client-only';
import { BaseChat } from '~/components/chat/BaseChat';
import { Chat } from '~/components/chat/Chat.client';
import { Header } from '~/components/header/Header';
import BackgroundRays from '~/components/ui/BackgroundRays';

export const meta: MetaFunction = () => {
    return [{ title: 'Lunao App' }, { name: 'description', content: 'Talk with Lunao, your AI coding assistant' }];
};

export const loader = () => json({});

export default function ChatRoute() {
    return (
        <div className="flex flex-col h-full w-full bg-bolt-elements-background-depth-1">
            <BackgroundRays />
            <Header />
            <ClientOnly fallback={<BaseChat />}>{() => <Chat />}</ClientOnly>
        </div>
    );
}
