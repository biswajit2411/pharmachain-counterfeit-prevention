// scripts/flagDrug.ts
import { ethers } from "hardhat";

async function main() {
  const contractAddr = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  const drugSupplyChain = await ethers.getContractAt("DrugSupplyChain", contractAddr);

  const drugIdStr = process.env.DRUG_ID;
  if (!drugIdStr) {
    throw new Error("❌ Please set DRUG_ID environment variable");
  }
  const drugId = parseInt(drugIdStr);

  // Use first signer (should be contract owner/admin)
  const [owner] = await ethers.getSigners();

  // Optional: show current status before flagging
  const before = await drugSupplyChain.getDrug(drugId);
  console.log(`Before: Status = ${before.status}, CurrentOwner = ${before.currentOwner}`);

  const tx = await drugSupplyChain.connect(owner).flagDrug(drugId);
  const receipt = await tx.wait();

  console.log("\n🚨 Drug flagged transaction mined");
  console.log(`TxHash: ${receipt.transactionHash}`);

  // Show updated status
  const after = await drugSupplyChain.getDrug(drugId);
  console.log(`After: Status = ${after.status}`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});