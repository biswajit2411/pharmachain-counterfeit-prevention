// scripts/setStatus.ts
import { ethers } from "hardhat";

async function main() {
  const contractAddr = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  const drugSupplyChain = await ethers.getContractAt("DrugSupplyChain", contractAddr);

  const drugIdStr = process.env.DRUG_ID;
  const newStatus = process.env.NEW_STATUS; // e.g. "Delivered", "Dispensed"

  if (!drugIdStr || !newStatus) {
    throw new Error("❌ Please set DRUG_ID and NEW_STATUS environment variables");
  }

  const drugId = parseInt(drugIdStr);

  // Show current status and owner
  const before = await drugSupplyChain.getDrug(drugId);
  console.log(`Before: Current Owner = ${before.currentOwner}, Status = ${before.status}`);

  // Use first signer (must be current owner or admin)
  const [signer] = await ethers.getSigners();
  const tx = await drugSupplyChain.connect(signer).setStatus(drugId, newStatus);
  const receipt = await tx.wait();

  console.log("\n✅ Status update transaction mined");
  console.log(`TxHash: ${receipt.transactionHash}`);

  const after = await drugSupplyChain.getDrug(drugId);
  console.log(`After: Current Owner = ${after.currentOwner}, Status = ${after.status}`);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});