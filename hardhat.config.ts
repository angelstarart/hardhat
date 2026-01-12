import hardhatToolboxMochaEthersPlugin from "@nomicfoundation/hardhat-toolbox-mocha-ethers";
import { configVariable, defineConfig } from "hardhat/config";
import dotenv from 'dotenv';

interface env {
  ALCHEMY_API_KEY: string,
  POLYGON_AMOY: string,
  POLYGON_MAINNET: string,
  PRIVATE_KEY: string
}

dotenv.config({path: '.env'});
const {ALCHEMY_API_KEY, POLYGON_AMOY, POLYGON_MAINNET, PRIVATE_KEY} = process.env as unknown as env;

console.log(ALCHEMY_API_KEY, 14);
console.log(PRIVATE_KEY, 15)
console.log(POLYGON_AMOY, 17)
console.log(POLYGON_MAINNET, 19)

export default defineConfig({
  plugins: [hardhatToolboxMochaEthersPlugin],
  solidity: {
    profiles: {
      default: {
        version: "0.8.28",
      },
      production: {
        version: "0.8.28",
        settings: {
          optimizer: {
            enabled: true,
            runs: 200,
          },
        },
      },
    },
  },
  networks: {
    hardhatMainnet: {
      type: "edr-simulated",
      chainType: "l1",
    },
    hardhatOp: {
      type: "edr-simulated",
      chainType: "op",
    },
    sepolia: {
      type: "http",
      chainType: "l1",
      url: configVariable("SEPOLIA_RPC_URL"),
      accounts: [configVariable("SEPOLIA_PRIVATE_KEY")],
    },
    polygon_amoy: {
      type: "http",
      chainType: "l1",
      url: configVariable(POLYGON_AMOY),
      accounts: [configVariable(`0x${PRIVATE_KEY}`)]
    },
    polygon_mainnet: {
      type: "http",
      chainType: "l1",
      url: configVariable(POLYGON_MAINNET),
      accounts: [configVariable(`0x${PRIVATE_KEY}`)]
    }
  },
});
