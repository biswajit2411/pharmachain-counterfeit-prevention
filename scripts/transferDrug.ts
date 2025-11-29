import { ethers } from "hardhat";

async function main() {
  const contractAddr = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  const drugSupplyChain = await ethers.getContractAt("DrugSupplyChain", contractAddr) as any;

  // Get inputs from environment variables
  const drugIdStr = process.env.DRUG_ID;
  const newOwner = process.env.NEW_OWNER;

  if (!drugIdStr || !newOwner) {
    throw new Error("❌ Please set DRUG_ID and NEW_OWNER environment variables");
  }

  const drugId = parseInt(drugIdStr);

  // Use the first signer as the one performing the transfer
  const [signer] = await ethers.getSigners();

  try {
    console.log("\n🚀 Initiating Drug Transfer...");
    console.log("---------------------------------------");
    console.log(`Drug ID     : ${drugId}`);
    console.log(`From        : ${signer.address}`);
    console.log(`To          : ${newOwner}`);

    const tx = await drugSupplyChain.connect(signer).transferDrug(drugId, newOwner);
    const receipt = await tx.wait();

    // Enhanced output
    console.log("\n🚚 Drug Transfer Successful!");
    console.log("---------------------------------------");
    console.log(`Drug ID     : ${drugId}`);
    console.log(`From        : ${signer.address}`);
    console.log(`To          : ${newOwner}`);
    console.log(`Status      : In Transit`);
    console.log(`Block Hash  : ${receipt.blockHash}`);
    console.log(`Tx Hash     : ${receipt.transactionHash}`);
    console.log("---------------------------------------");

    // Fetch and display updated drug details
    const drug = await drugSupplyChain.getDrug(drugId);
    console.log("\n📦 Updated Drug Details:");
    console.log(`Current Owner : ${drug.currentOwner}`);
    console.log(`Drug Status   : ${drug.status}`);
    console.log(`Drug Code     : ${drug.drugCode}`);
    console.log("---------------------------------------");

  } catch (error: any) {
    console.error("\n❌ Transfer failed. Reason:");
    if (error.reason) {
      console.error("🔹", error.reason);
    } else if (error.error && error.error.message) {
      console.error("🔹", error.error.message);
    } else {
      console.error(error);
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});


// import { ethers } from "hardhat";

// async function main() {
//   const contractAddr = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
//   const drugSupplyChain = await ethers.getContractAt("DrugSupplyChain", contractAddr);

//   // Get inputs from environment variables
//   const drugIdStr = process.env.DRUG_ID;
//   const newOwner = process.env.NEW_OWNER;

//   if (!drugIdStr || !newOwner) {
//     throw new Error("❌ Please set DRUG_ID and NEW_OWNER environment variables");
//   }

//   const drugId = parseInt(drugIdStr);

//   // Use the first signer as the one performing the transfer
//   const [signer] = await ethers.getSigners();

//   // Perform transfer
//   const tx = await drugSupplyChain.connect(signer).transferDrug(drugId, newOwner);
//   const receipt = await tx.wait();

//   console.log("\n🚚 Drug Transfer Successful!");
//   console.log("---------------------------------------");
//   console.log(`Drug ID     : ${drugId}`);
//   console.log(`From        : ${signer.address}`);
//   console.log(`To          : ${newOwner}`);
//   console.log(`Status      : In Transit`);
//   console.log(`BlockHash   : ${receipt.blockHash}`);
//   console.log(`Tx Hash     : ${receipt.transactionHash}`);
//   console.log("---------------------------------------");

//   // Optionally - Fetch updated status from blockchain
//   const drug = await drugSupplyChain.getDrug(drugId);
//   console.log("\n📦 Updated Drug Details:");
//   console.log(`Current Owner : ${drug.currentOwner}`);
//   console.log(`Drug Status   : ${drug.status}`);
// }

// main().catch((err) => {
//   console.error(err);
//   process.exitCode = 1;
// });


// // import { ethers } from "hardhat";

// // async function main() {
// //   const contractAddr = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // deployed contract address
// //   const drugSupplyChain = await ethers.getContractAt("DrugSupplyChain", contractAddr) as any;

// //   // Get inputs from environment variables
// //   const drugIdStr = process.env.DRUG_ID;
// //   const newOwner = process.env.NEW_OWNER;

// //   if (!drugIdStr || !newOwner) {
// //     throw new Error("❌ Please set DRUG_ID and NEW_OWNER environment variables");
// //   }

// //   const drugId = parseInt(drugIdStr);

// //   // Use the first signer as the one performing the transfer
// //   const [signer] = await ethers.getSigners();

// //   const tx = await drugSupplyChain.connect(signer).transferDrug(drugId, newOwner);
// //   await tx.wait();

// //   console.log(`✅ Drug ID ${drugId} transferred to ${newOwner}`);
// // }

// // main().catch((err) => {
// //   console.error(err);
// //   process.exitCode = 1;
// // });