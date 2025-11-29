import { ethers } from "hardhat";

async function main() {
  const [owner] = await ethers.getSigners();
  const contractAddr = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

  const drugSupplyChain = await ethers.getContractAt("DrugSupplyChain", contractAddr);

  const name = process.env.DRUG_NAME;
  const manufacturer = process.env.MANUFACTURER;

  if (!name || !manufacturer) {
    throw new Error("❌ Please set DRUG_NAME and MANUFACTURER environment variables");
  }

  const manufactureDate = Math.floor(Date.now() / 1000);

  const tx = await drugSupplyChain.connect(owner).addDrug(name, manufacturer, manufactureDate);
  const receipt = await tx.wait();

  // 🔍 Extract Drug ID from logs
  let drugId = null;
  for (const log of receipt.logs) {
    try {
      const parsedLog = drugSupplyChain.interface.parseLog(log);
      if (parsedLog.name === "DrugAdded") {
        drugId = parsedLog.args.drugId;
        break;
      }
    } catch {}
  }

  if (!drugId) {
    throw new Error("❌ Could not extract drugId from transaction events");
  }

  // 📦 Now get complete drug details (using updated getDrug)
  const drug = await drugSupplyChain.getDrug(drugId);

  console.log("\n🎉 Drug successfully added to blockchain!");
  console.log("-----------------------------------------------");
  console.log(`Drug ID           : ${drug.id}`);
  console.log(`Name              : ${drug.name}`);
  console.log(`Manufacturer      : ${drug.manufacturer}`);
  console.log(`Manufacture Date  : ${new Date(Number(drug.manufactureDate) * 1000).toLocaleString()}`);
  console.log(`Current Owner     : ${drug.currentOwner}`);
  console.log(`Drug Code (Auth)  : ${drug.drugCode}`);
  console.log(`Status            : ${drug.status}`);
  console.log("-----------------------------------------------");
}

main().catch(console.error);



// import { ethers } from "hardhat";

// async function main() {
//   const [owner] = await ethers.getSigners();
//   const contractAddr = "0x5FbDB2315678afecb367f032d93F642f64180aa3";

//   const drugSupplyChain = await ethers.getContractAt("DrugSupplyChain", contractAddr) as any;

//   // Get drug info from environment variables
//   const name = process.env.DRUG_NAME;
//   const manufacturer = process.env.MANUFACTURER;

//   if (!name || !manufacturer) {
//     throw new Error("❌ Please set DRUG_NAME and MANUFACTURER environment variables");
//   }

//   const manufactureDate = Math.floor(Date.now() / 1000);

//   const tx = await drugSupplyChain.connect(owner).addDrug(name, manufacturer, manufactureDate);
//   await tx.wait();

//   console.log(`✅ Drug added: ${name} by ${manufacturer} at ${new Date().toISOString()}`);
// }

// main().catch(console.error);