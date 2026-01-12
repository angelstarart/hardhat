import { network } from "hardhat";

const { ethers } = await network.connect({
    network: "polygon_mainnet",
    chainType: "l1",
});

async function main() {
    const contractAddress: string = process.env.CONTRACT_ADDRESS || "";
    const tokenId: string = process.env.TOKEN_ID || "0";

    if (!contractAddress) {
        throw new Error("Please set CONTRACT_ADDRESS in .env");
    }

    const MyNFT = await ethers.getContractFactory("MyNFT");
    const myNFT = MyNFT.attach(contractAddress);

    console.log("Contract Address:", contractAddress);
    console.log("Token ID:", tokenId);
    console.log("\nFetching NFT information...\n");

    try {
        const owner = await myNFT.ownerOf(tokenId);
        console.log("Owner:", owner);

        const tokenURI = await myNFT.tokenURI(tokenId);
        console.log("Token URI:", tokenURI);

        const totalMinted = await myNFT.getCurrentTokenId();
        console.log("Total Minted:", totalMinted.toString());

        const name = await myNFT.name();
        const symbol = await myNFT.symbol();
        console.log("Collection Name:", name);
        console.log("Collection Symbol:", symbol);

    } catch (error) {
        console.error("Error fetching NFT info:", error);
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
