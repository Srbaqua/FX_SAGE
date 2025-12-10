import { useAccount, useBalance } from 'wagmi';

const USDC_ADDRESS = '0xUSDC_Fraxtal_Contract_HERE'; // 🛠 Replace with real Fraxtal USDC contract
const KRWQ_ADDRESS = '0xKRWQ_Fraxtal_Contract_HERE'; // 🛠 Replace with real Fraxtal KRWQ contract

export function BalancePanel() {
  const { address } = useAccount();

  const { data: usdc, isLoading: loadingUSDC, error: errorUSDC } = useBalance({
    address,
    token: USDC_ADDRESS,
    watch: true,
  });

  const { data: krwq, isLoading: loadingKRWQ, error: errorKRWQ } = useBalance({
    address,
    token: KRWQ_ADDRESS,
    watch: true,
  });

  return (
    <div className="p-4 rounded-xl border shadow space-y-3">
      <h2 className="text-lg font-semibold">Your Balances</h2>

      <div>
        <strong>USDC:</strong>{' '}
        {errorUSDC ? (
          <span className="text-red-500">Error loading</span>
        ) : loadingUSDC ? (
          'Loading...'
        ) : (
          `${usdc?.formatted} ${usdc?.symbol}`
        )}
      </div>

      <div>
        <strong>KRWQ:</strong>{' '}
        {errorKRWQ ? (
          <span className="text-red-500">Error loading</span>
        ) : loadingKRWQ ? (
          'Loading...'
        ) : (
          `${krwq?.formatted} ${krwq?.symbol}`
        )}
      </div>
    </div>
  );
}
