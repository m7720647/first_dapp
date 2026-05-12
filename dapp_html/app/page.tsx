import { ConnectButton } from "@rainbow-me/rainbowkit";
import {
  ArrowDownUp,
  BadgeDollarSign,
  Coins,
  Landmark,
  LockKeyhole,
  ShieldCheck,
  WalletCards,
} from "lucide-react";
import { supportedChains } from "@/lib/chains";

const marketStats = [
  { label: "Total supplied", value: "$0.00", hint: "waiting for contract" },
  { label: "Total borrowed", value: "$0.00", hint: "waiting for contract" },
  { label: "Protocol APY", value: "--", hint: "oracle pending" },
  { label: "Health factor", value: "--", hint: "connect wallet" },
];

const assets = [
  {
    symbol: "stETH",
    name: "Staked Ether",
    supplyApy: "--",
    borrowApy: "--",
    collateral: "Enabled",
  },
  {
    symbol: "USDC",
    name: "USD Coin",
    supplyApy: "--",
    borrowApy: "--",
    collateral: "Paused",
  },
  {
    symbol: "WETH",
    name: "Wrapped Ether",
    supplyApy: "--",
    borrowApy: "--",
    collateral: "Enabled",
  },
];

const integrationSteps = [
  "Add contract addresses per chain",
  "Import ABI files from deployments",
  "Wire useReadContract market queries",
  "Add write flows for stake, deposit, borrow, repay",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f4f1ea] text-[#17140f]">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-4 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 border-b border-[#17140f]/10 pb-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1f8a70]">
              StakeLend MVP
            </p>
            <h1 className="mt-1 text-3xl font-semibold tracking-normal sm:text-4xl">
              Staking-backed lending desk
            </h1>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="rounded-md border border-[#17140f]/10 bg-white px-3 py-2 text-sm text-[#5b5448] shadow-sm">
              Chains: {supportedChains.map((chain) => chain.name).join(" / ")}
            </div>
            <ConnectButton
              accountStatus="address"
              chainStatus="icon"
              showBalance={false}
            />
          </div>
        </header>

        <section className="grid gap-3 md:grid-cols-4">
          {marketStats.map((item) => (
            <div
              key={item.label}
              className="rounded-md border border-[#17140f]/10 bg-white p-4 shadow-sm"
            >
              <p className="text-sm text-[#6c6256]">{item.label}</p>
              <p className="mt-2 text-2xl font-semibold">{item.value}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#9a6b2f]">
                {item.hint}
              </p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-md border border-[#17140f]/10 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-[#17140f]/10 px-4 py-3">
              <div>
                <h2 className="text-lg font-semibold">Markets</h2>
                <p className="text-sm text-[#6c6256]">
                  Contract-backed asset rows will replace these placeholders.
                </p>
              </div>
              <Landmark className="size-5 text-[#1f8a70]" aria-hidden />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-left text-sm">
                <thead className="bg-[#f8f6f1] text-xs uppercase tracking-[0.14em] text-[#6c6256]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Asset</th>
                    <th className="px-4 py-3 font-semibold">Supply APY</th>
                    <th className="px-4 py-3 font-semibold">Borrow APY</th>
                    <th className="px-4 py-3 font-semibold">Collateral</th>
                    <th className="px-4 py-3 font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#17140f]/10">
                  {assets.map((asset) => (
                    <tr key={asset.symbol}>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className="grid size-9 place-items-center rounded-md bg-[#17140f] text-xs font-semibold text-white">
                            {asset.symbol.slice(0, 2)}
                          </div>
                          <div>
                            <p className="font-semibold">{asset.symbol}</p>
                            <p className="text-xs text-[#6c6256]">{asset.name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 font-medium">{asset.supplyApy}</td>
                      <td className="px-4 py-4 font-medium">{asset.borrowApy}</td>
                      <td className="px-4 py-4">
                        <span className="rounded-md border border-[#17140f]/10 px-2 py-1 text-xs font-medium">
                          {asset.collateral}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <button className="inline-flex h-9 items-center gap-2 rounded-md bg-[#1f8a70] px-3 text-sm font-semibold text-white transition hover:bg-[#18725c]">
                          <ArrowDownUp className="size-4" aria-hidden />
                          Manage
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <aside className="flex flex-col gap-4">
            <div className="rounded-md border border-[#17140f]/10 bg-[#17140f] p-4 text-white shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">Wallet position</h2>
                <WalletCards className="size-5 text-[#b9d8cc]" aria-hidden />
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Metric icon={Coins} label="Supplied" value="$0.00" />
                <Metric icon={BadgeDollarSign} label="Borrowed" value="$0.00" />
                <Metric icon={LockKeyhole} label="Collateral" value="$0.00" />
                <Metric icon={ShieldCheck} label="Risk" value="--" />
              </div>
            </div>

            <div className="rounded-md border border-[#17140f]/10 bg-white p-4 shadow-sm">
              <h2 className="text-lg font-semibold">Contract integration</h2>
              <div className="mt-4 space-y-3">
                {integrationSteps.map((step, index) => (
                  <div key={step} className="flex gap-3">
                    <span className="grid size-6 shrink-0 place-items-center rounded-md bg-[#e8dfd2] text-xs font-semibold text-[#17140f]">
                      {index + 1}
                    </span>
                    <p className="text-sm text-[#5b5448]">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </section>
      </div>
    </main>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Coins;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-md border border-white/10 bg-white/5 p-3">
      <Icon className="size-4 text-[#b9d8cc]" aria-hidden />
      <p className="mt-3 text-xs text-white/65">{label}</p>
      <p className="mt-1 text-lg font-semibold">{value}</p>
    </div>
  );
}
