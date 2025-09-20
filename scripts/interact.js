// npx hardhat console --network hyper

require("dotenv").config();

const phs = await ethers.getContractAt("PumpHypeStaking", process.env.HYPE_HYPE_STAKING);
const [admin] = await ethers.getSigners();

// https://hyperevm-block-toggle.vercel.app/ (change to "big-block" mode if block gas limit exceeded)
