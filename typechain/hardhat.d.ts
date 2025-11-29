import "hardhat/types/runtime";
import { EthersProviderWrapper, EthersContractFactory } from "@nomicfoundation/hardhat-ethers/types";

declare module "hardhat/types/runtime" {
  interface HardhatRuntimeEnvironment {
    /**
     * Hardhat's ethers plugin
     */
    ethers: typeof import("hardhat").ethers;
  }
}