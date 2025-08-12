const { expect } = require("chai");
const hre = require("hardhat");
const { time } = require("@nomicfoundation/hardhat-toolbox/network-helpers");

describe("Inbox", function () {
  async function deployInboxFixture() {
    const inbox = await hre.ethers.deployContract("Inbox", ["Hello World"], {
      gasLimit: 1000000,
    });
    return { inbox };
  }

  it("has default message", async function () {

    const { inbox } = await deployInboxFixture();
    // assert that the value is correct
    expect(await inbox.message()).to.equal("Hello World");
  });
});
