import { network } from "hardhat";

const { ethers } = await network.connect({
    network: "polygon_mainnet",
    chainType: "l1",
});

async function main() {
    const MyNFT = await ethers.getContractFactory("MyNFT");
    const myNFT = await MyNFT.deploy();

    await myNFT.waitForDeployment();

    const contractAddress = await myNFT.getAddress();
    console.log("NFT Contract deployed to:", contractAddress);

    // Save the address for later use
    console.log("\nSave this address for minting:");
    console.log(`CONTRACT_ADDRESS=${contractAddress}`);
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });