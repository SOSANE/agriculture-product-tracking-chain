import { defineConfig } from "hardhat/config";
import hardhatEthers from "@nomicfoundation/hardhat-ethers";

export default defineConfig({
  plugins: [hardhatEthers],
  solidity: {
    version: "0.8.28",
    settings: {
      optimizer: {
        enabled: true,
        runs: 100,
      },
      viaIR: true,
    },
  },
  networks: {
    default: {
      type: "edr-simulated",
      chainId: 1337,
    },
    node: {
      type: "edr-simulated",
      chainId: 1337,
    },
    hardhat: {
      type: "edr-simulated",
      chainId: 1337,
    },
    localhost: {
      type: "http",
      chainId: 1337,
      url: "http://0.0.0.0:8545",
    },
  },
});
