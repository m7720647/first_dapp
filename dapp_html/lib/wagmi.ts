import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { http } from "wagmi";
import { hardhat, sepolia } from "wagmi/chains";
import { supportedChains } from "./chains";

export const wagmiConfig = getDefaultConfig({
  appName: "StakeLend MVP",
  appDescription: "A staking and lending dapp MVP.",
  projectId:
    process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID ?? "stake-lend-dev",
  chains: supportedChains,
  transports: {
    [sepolia.id]: http(),
    [hardhat.id]: http("http://127.0.0.1:8545"),
  },
  ssr: true,
});
