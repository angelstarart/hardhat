// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/token/common/ERC2981.sol";

contract DragonGodMandala is ERC721, ERC2981 {
    constructor(address royaltyReceiver) ERC721("Dragon God Mandala", "DGM") {
        _setDefaultRoyalty(royaltyReceiver, 750); // 7.5%
    }

    function supportsInterface(bytes4 interfaceId)
    public
    view
    override(ERC721, ERC2981)
    returns (bool)
    {
        return super.supportsInterface(interfaceId);
    }
}

