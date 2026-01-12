import fs from "fs";

const BASE_IMAGE_CID = "bafybeih7kvnewasgidcen4afasyvvflevi7sbvevvrdqd5rtzpchbm754u";

const variants = [
    { name: "Gold Guardian", rarity: "Rare" },
    { name: "Silver Guardian", rarity: "Rare" },
    { name: "Twin Harmony", rarity: "Epic" },
    { name: "Eclipse Dragon", rarity: "Legendary" }
];

for (let i = 0; i < variants.length; i++) {
    const metadata = {
        name: `Dragon God Mandala #${i + 1}`,
        description: "Sacred Dragon God mandala NFT invoking good luck and purification.",
        image: `ipfs://${BASE_IMAGE_CID}`,
        attributes: [
            { trait_type: "Dragon Variant", value: variants[i].name },
            { trait_type: "Rarity Class", value: variants[i].rarity },
            { trait_type: "Sacred Geometry", value: "Mandala" },
            { trait_type: "Spiritual Function", value: "Talisman" }
        ]
    };

    fs.writeFileSync(
        `./metadata/${i}.json`,
        JSON.stringify(metadata, null, 2)
    );
}
