import { ethers } from "hardhat";

async function main() {
  const contractAddr = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
  const drugSupplyChain = await ethers.getContractAt("DrugSupplyChain", contractAddr);

  // Get drugId from environment variable
  const drugIdStr = process.env.DRUG_ID;
  if (!drugIdStr) {
    throw new Error("❌ Please set DRUG_ID environment variable");
  }

  const drugId = parseInt(drugIdStr);

  // Call verifyDrug() from contract
  const [exists, drugCode] = await drugSupplyChain.verifyDrug(drugId);

  console.log("\n🔍 Drug Verification Result");
  console.log("----------------------------------");
  console.log(`Drug ID      : ${drugId}`);
  console.log(`Exists       : ${exists ? "Yes" : "No"}`);

  if (exists) {
    console.log(`Drug Code    : ${drugCode}`);
    console.log("\n🛡️ Drug is authentic and recorded on blockchain.");
  } else {
    console.log("\n⚠️ WARNING: Drug Not Found or Possibly Counterfeit!");
  }

  console.log("----------------------------------");
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
