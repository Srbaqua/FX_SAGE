import { config as dotenvConfig } from "dotenv";
import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox-viem";

dotenvConfig();

const { FRACTAL_RPC_URL, AGENT_SIGNER_PRIVATE_KEY } = process.env;

const config: HardhatUserConfig = {
  solidity: {
    version: "0.8.28",
    settings: {
      optimizer: { enabled: true, runs: 500 },
    },
  },
  networks: {
    fraxtal: {
      url: FRACTAL_RPC_URL || "",
      accounts: AGENT_SIGNER_PRIVATE_KEY ? [AGENT_SIGNER_PRIVATE_KEY] : [],
      chainId: 252, // Fraxtal main/test share id; adjust if testnet differs
    },
    hardhat: {},
  },
  etherscan: {
    apiKey: {
      fraxtal: "placeholder",
    },
  },
};

export default config;

