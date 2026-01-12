import { network } from "hardhat";

const { ethers } = await network.connect({
    network: "polygon_mainnet",
    chainType: "l1",
});

interface NFTMetadata {
    recipient: string;
    tokenURI: string;
}

async function main() {
    const contractAddress: string = process.env.CONTRACT_ADDRESS || "";

    if (!contractAddress) {
        throw new Error("Please set CONTRACT_ADDRESS in .env");
    }

    const MyNFT = await ethers.getContractFactory("MyNFT");
    const myNFT = MyNFT.attach(contractAddress);

    // Array of NFTs to mint
    const nftsToMint: NFTMetadata[] = [
        {
            recipient: "0x...",
            tokenURI: "ipfs://YOUR_PINATA_CID/metadata1.json"
        },
        {
            recipient: "0x...",
            tokenURI: "ipfs://YOUR_PINATA_CID/metadata2.json"
        }
    ];

    console.log(`Minting ${nftsToMint.length} NFTs...`);

    for (let i = 0; i < nftsToMint.length; i++) {
        const nft = nftsToMint[i];
        console.log(`\nMinting NFT ${i + 1}/${nftsToMint.length}`);
        console.log("Recipient:", nft.recipient);
        console.log("Token URI:", nft.tokenURI);

        const tx = await myNFT.mintNFT(nft.recipient, nft.tokenURI);
        await tx.wait();

        console.log("Transaction hash:", tx.hash);
        console.log("✓ Minted successfully");
    }

    console.log("\nAll NFTs minted successfully!");
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });