require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.28",
  networks: {
    sepolia: {
      url: "https://sepolia.infura.io/v3/72ee2f483626429ab30c674d52862ef7",
      accounts: ["97c2242873584e7a8a5e20456e74dca8a2ca4d9252b8916a9dda8615b607fcd6"]
    }
  }
};
