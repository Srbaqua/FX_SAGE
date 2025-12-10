// wagmiConfig.ts
import { configureChains, createClient } from 'wagmi';
import { publicProvider } from 'wagmi/providers/public';
import { fraxtalChain } from './useWallet';

const { chains, provider, webSocketProvider } = configureChains(
  [fraxtalChain],
  [publicProvider()]
);

export const config = createClient({
  autoConnect: true,
  provider,
  webSocketProvider,
});
