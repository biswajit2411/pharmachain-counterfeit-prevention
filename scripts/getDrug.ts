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

  // Fetch full drug info (now includes drugCode and status)
  const [id, name, manufacturer, manufactureDate, currentOwner, drugCode, status] =
    await drugSupplyChain.getDrug(drugId);

  console.log("\n📦 Drug Details");
  console.log("--------------------------------------------");
  console.log(`Drug ID           : ${id.toString()}`);
  console.log(`Name              : ${name}`);
  console.log(`Manufacturer      : ${manufacturer}`);
  console.log(`Manufacture Date  : ${new Date(Number(manufactureDate) * 1000).toLocaleString()}`);
  console.log(`Current Owner     : ${currentOwner}`);
  console.log(`Drug Code (Auth)  : ${drugCode}`);
  console.log(`Current Status    : ${status}`);
  console.log("--------------------------------------------");

  // Fetch transfer history
  const [froms, tos, timestamps] = await drugSupplyChain.getTransferHistory(drugId);

  console.log("\n📜 Transfer History:");
  if (froms.length === 0) {
    console.log("No transfers recorded yet.");
  } else {
    for (let i = 0; i < froms.length; i++) {
      console.log(`\nTransfer #${i + 1}`);
      console.log(`  From      : ${froms[i]}`);
      console.log(`  To        : ${tos[i]}`);
      console.log(`  Timestamp : ${new Date(Number(timestamps[i]) * 1000).toLocaleString()}`);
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
//   const drugSupplyChain = await ethers.getContractAt("DrugSupplyChain", contractAddr) as any;

//   // Get drugId from environment variable
//   const drugIdStr = process.env.DRUG_ID;
//   if (!drugIdStr) {
//     throw new Error("❌ Please set DRUG_ID environment variable");
//   }

//   const drugId = parseInt(drugIdStr);

//   // Destructure the tuple returned by getDrug()
//   const [id, name, manufacturer, manufactureDate, currentOwner] = await drugSupplyChain.getDrug(drugId);

//   console.log("Drug ID:", id.toString());
//   console.log("Name:", name);
//   console.log("Manufacturer:", manufacturer);
//   console.log("Manufacture Date:", new Date(Number(manufactureDate) * 1000).toLocaleString());
//   console.log("Current Owner:", currentOwner);
// }

// main().catch((err) => {
//   console.error(err);
//   process.exitCode = 1;
// });