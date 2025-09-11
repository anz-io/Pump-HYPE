// npx hardhat console --network hypetest

require("dotenv").config();

const pm = await ethers.getContractAt("PumpHypeStaking", process.env.HYPETEST_HYPE_STAKING);
const [admin] = await ethers.getSigners();
