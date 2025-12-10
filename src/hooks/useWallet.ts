import { useEffect } from 'react';
import {
  useAccount,
  useConnect,
  useDisconnect,
  useNetwork,
  useSwitchNetwork,
  chain as wagmiChains,
} from 'wagmi';
import { InjectedConnector } from 'wagmi/connectors/injected';

export const fraxtalChain = {
  ...wagmiChains.mainnet, // Inherit base structure
  id: 252,
  name: 'Fraxtal',
  rpcUrls: {
    default: 'https://rpc.frax.com',
  },
  nativeCurrency: {
    name: 'Ethereum',
    symbol: 'ETH',
    decimals: 18,
  },
  blockExplorers: {
    default: { name: 'Fraxscan', url: 'https://fraxscan.com' },
  },
};

export function useWallet() {
  const { connect } = useConnect({
    connector: new InjectedConnector(),
  });
  const { disconnect } = useDisconnect();
  const { isConnected, address } = useAccount();
  const { chain } = useNetwork();
  const { switchNetwork } = useSwitchNetwork();

  const isWrongNetwork = isConnected && chain?.id !== fraxtalChain.id;

  useEffect(() => {
    if (isWrongNetwork && switchNetwork) {
      switchNetwork(fraxtalChain.id);
    }
  }, [isWrongNetwork, switchNetwork]);

  return {
    connect,
    disconnect,
    isConnected,
    address,
    isWrongNetwork,
    currentChain: chain,
  };
}
