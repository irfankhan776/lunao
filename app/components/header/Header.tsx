import { useStore } from '@nanostores/react';
import { ClientOnly } from 'remix-utils/client-only';
import { useNavigate } from '@remix-run/react';
import { chatStore } from '~/lib/stores/chat';
import { authStore, signOut } from '~/lib/stores/auth';
import { classNames } from '~/utils/classNames';
import { HeaderActionButtons } from './HeaderActionButtons.client';
import { ChatDescription } from '~/lib/persistence/ChatDescription.client';
import { toast } from 'react-toastify';
import { showLoading, hideLoading } from '~/lib/stores/loading';

export function Header() {
  const chat = useStore(chatStore);
  const auth = useStore(authStore);
  const navigate = useNavigate();

  const handleSignOut = async () => {
    // Show loading screen with custom message
    showLoading('Signing out...');

    await signOut();
    toast.success('Signed out successfully');

    // Navigate to landing page after a short delay
    setTimeout(() => {
      navigate('/');
      hideLoading();
    }, 1000);
  };

  return (
    <header
      className={classNames('flex items-center px-4 border-b h-[var(--header-height)]', {
        'border-transparent': !chat.started,
        'border-bolt-elements-borderColor': chat.started,
      })}
    >
      <div className="flex items-center gap-2 z-logo text-bolt-elements-textPrimary cursor-pointer">
        <div className="i-ph:sidebar-simple-duotone text-xl" />
        <a href="/chat" className="text-2xl font-semibold flex items-center">
          <span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">Lunao</span>
        </a>
      </div>

      {chat.started ? (
        <>
          <span className="flex-1 px-4 truncate text-center text-bolt-elements-textPrimary">
            <ClientOnly>{() => <ChatDescription />}</ClientOnly>
          </span>
          <ClientOnly>
            {() => (
              <div className="flex items-center gap-4">
                <HeaderActionButtons chatStarted={chat.started} />
                {auth.user && (
                  <div className="flex items-center gap-3 pl-4 border-l border-bolt-elements-borderColor">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-500 font-medium">
                      {auth.user.email?.[0].toUpperCase()}
                    </div>
                    <button
                      onClick={handleSignOut}
                      className="i-ph:sign-out text-xl text-bolt-elements-textSecondary hover:text-bolt-elements-textPrimary transition-colors"
                      title="Sign Out"
                    />
                  </div>
                )}
              </div>
            )}
          </ClientOnly>
        </>
      ) : (
        <div className="flex-1 flex justify-end">
          {auth.user && (
            <div className="flex items-center gap-3">
              <span className="text-sm text-bolt-elements-textSecondary">{auth.user.email}</span>
              <button
                onClick={handleSignOut}
                className="px-3 py-1.5 text-sm rounded-md bg-bolt-elements-background-depth-2 hover:bg-bolt-elements-background-depth-3 transition-colors"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
