import {network} from "hardhat";

const { ethers } = await network.connect({
    network: "polygon_mainnet",
    chainType: "l1",
});

async function main() {
    // Replace with your deployed contract address
    const contractAddress: string = process.env.CONTRACT_ADDRESS || "YOUR_DEPLOYED_CONTRACT_ADDRESS";

    if (!contractAddress || contractAddress === "YOUR_DEPLOYED_CONTRACT_ADDRESS") {
        throw new Error("Please set CONTRACT_ADDRESS in .env or update the script");
    }

    const MyNFT = await ethers.getContractFactory("MyNFT");
    const myNFT = MyNFT.attach(contractAddress);

    // Your Pinata IPFS URI (including metadata JSON)
    const tokenURI: string = process.env.TOKEN_URI || "ipfs://YOUR_PINATA_CID/metadata.json";

    // Get the signer's address or use a specific recipient
    const [signer] = await ethers.getSigners();
    const recipientAddress: string = process.env.RECIPIENT_ADDRESS || signer.address;

    console.log("Minting NFT...");
    console.log("Contract:", contractAddress);
    console.log("Recipient:", recipientAddress);
    console.log("Token URI:", tokenURI);

    const tx = await myNFT.mintNFT(recipientAddress, tokenURI);
    console.log("Transaction submitted:", tx.hash);

    await tx.wait();
    console.log("NFT minted successfully!");

    // Get the token ID
    const tokenId = await myNFT.getCurrentTokenId();
    console.log("Token ID:", (tokenId - 1n).toString());
    console.log("\nView on OpenSea:");
    console.log(`https://testnets.opensea.io/assets/sepolia/${contractAddress}/${(tokenId - 1n).toString()}`);
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });