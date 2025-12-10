import { http, createConfig } from 'wagmi';
import { fraxtal, fraxtalTestnet, mainnet } from 'wagmi/chains';
import { injected, walletConnect } from 'wagmi/connectors';


// wagmiConfig.ts
import { http, createConfig } from 'wagmi';
import { fraxtalChain } from './useWallet'; // update path as needed
import { publicProvider } from 'wagmi/providers/public';

export const config = createConfig({
  chains: [fraxtalChain],
  transports: {
    [fraxtalChain.id]: http(), // defaults to RPC from chain object
  },
  ssr: false,
});

// Fraxtal chain configuration
export const fraxtalChain = {
  ...fraxtal,
  name: 'Fraxtal',
};

export const config = createConfig({
  chains: [fraxtal, fraxtalTestnet, mainnet],
  connectors: [
    injected(),
  ],
  transports: {
    [fraxtal.id]: http(),
    [fraxtalTestnet.id]: http(),
    [mainnet.id]: http(),
  },
});
