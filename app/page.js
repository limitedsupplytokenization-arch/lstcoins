"use client";
import { useState } from "react";
import { ethers } from "ethers";
import { EthereumClient, w3mConnectors, w3mProvider } from "@web3modal/ethereum";
import { Web3Modal } from "@web3modal/react";
import { configureChains, createConfig, useAccount, useConnect, useDisconnect } from "wagmi";
import { mainnet, base } from "wagmi/chains";

const TOKEN_ADDRESS = "0x1D41F2046E119A9Ad132Fc909045a02DE6E7e502";
const ROUTER_ADDRESS = "0xE592427A0AEce92De3Edee1F18E0157C05861564";

const projectId = "564107dd22a6b2f5ba606b3ad2681d80"; 

const chains = [base];
const { publicClient } = configureChains(chains, [w3mProvider({ projectId })]);
const wagmiConfig = createConfig({
  autoConnect: true,
  connectors: w3mConnectors({ projectId, chains }),
  publicClient
});
const ethereumClient = new EthereumClient(wagmiConfig, chains);

export default function Home() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const [amount, setAmount] = useState("");

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold mb-4">Swap Panel</h1>

      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg w-96">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
          className="w-full p-2 mb-4 rounded bg-gray-700"
        />
        <button className="w-full bg-blue-500 hover:bg-blue-600 p-2 rounded mb-4">
          Swap
        </button>
        {isConnected ? (
          <button onClick={() => disconnect()} className="w-full bg-red-500 p-2 rounded">
            Disconnect ({address.slice(0, 6)}...{address.slice(-4)})
          </button>
        ) : (
          connectors.map((connector) => (
            <button
              key={connector.id}
              onClick={() => connect({ connector })}
              className="w-full bg-green-500 p-2 rounded"
            >
              Connect Wallet
            </button>
          ))
        )}
      </div>

      <Web3Modal projectId={projectId} ethereumClient={ethereumClient} />
    </div>
  );
}
