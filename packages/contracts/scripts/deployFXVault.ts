import { ethers } from "hardhat";

async function main() {
  const admin = process.env.ADMIN_ADDRESS;
  const executor = process.env.AGENT_EXECUTOR_ADDRESS;

  if (!admin || !executor) {
    throw new Error("Set ADMIN_ADDRESS and AGENT_EXECUTOR_ADDRESS env vars");
  }

  const FXVault = await ethers.getContractFactory("FXVault");
  const fxVault = await FXVault.deploy(admin, executor);

  await fxVault.deployed();
  console.log("FXVault deployed to:", fxVault.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

