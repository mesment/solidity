// This setup uses Hardhat Ignition to manage smart contract deployments.
// Learn more about it at https://hardhat.org/ignition

const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

module.exports = buildModule("InboxModule", (m) => {
  const initialMessage = m.getParameter("initialMessage", "Hello World");

  const inbox = m.contract("Inbox", [initialMessage], {
    gasLimit: 1000000
  });

  return { inbox };
});
