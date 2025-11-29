import { expect } from "chai";
import hre from "hardhat";

const { ethers } = hre;

describe("Counter", function () {
  let counter: any;

  beforeEach(async function () {
    const CounterFactory = await ethers.getContractFactory("Counter");
    counter = await CounterFactory.deploy();
    await counter.waitForDeployment();
  });

  it("Should emit Increment event", async function () {
    await expect(counter.inc())
      .to.emit(counter, "Increment")
      .withArgs(1n);
  });

  it("Sum of Increment events should match current value", async function () {
    const deploymentBlock = await ethers.provider.getBlockNumber();

    for (let i = 1; i <= 10; i++) {
      await counter.incBy(i);
    }

    const events = await counter.queryFilter(
      counter.filters.Increment(),
      deploymentBlock,
      "latest"
    );

    let total = 0n;
    for (const event of events) {
      total += event.args.by;
    }

    expect(await counter.x()).to.equal(total);
  });
});
