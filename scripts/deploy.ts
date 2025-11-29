// import hre from "hardhat";

// async function main() {
//   const { ethers, network } = hre;
//   const [deployer] = await ethers.getSigners();

//   console.log("Deploying with account:", deployer.address);
//   console.log("Network:", network.name);

//   // Use your actual contract name here
//   const DrugSupplyChainFactory = await ethers.getContractFactory("DrugSupplyChain");
//   const drugSupplyChain = await DrugSupplyChainFactory.deploy();
//   await drugSupplyChain.deployed();

//   console.log("DrugSupplyChain deployed at:", drugSupplyChain.address);
// }

// main().catch((err) => {
//   console.error(err);
//   process.exitCode = 1;
// });
import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  const DrugSupplyChainFactory = await ethers.getContractFactory("DrugSupplyChain");
  const drugSupplyChain = await DrugSupplyChainFactory.deploy();
  await drugSupplyChain.waitForDeployment(); // <-- ethers v6 uses waitForDeployment() instead of .deployed()
  console.log("DrugSupplyChain deployed at:", await drugSupplyChain.getAddress());
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
