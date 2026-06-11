// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract GauravToken {

    string public constant name = "Gaurav Token";
    string public constant symbol = "GRV";
    uint8 public constant decimals = 18;

    uint256 public totalSupply;
    uint256 public tokenPrice = 0.0001 ether;

    mapping(address => uint256) public balanceOf;

    event TokensPurchased(
        address indexed buyer,
        uint256 amount,
        uint256 cost
    );

    constructor() {
        totalSupply = 10000000 * 10 ** decimals;
    }

    function buyTokens(
        uint256 amount
    ) external payable {

        uint256 cost = amount * tokenPrice;

        require(
            msg.value >= cost,
            "Insufficient ETH"
        );

        balanceOf[msg.sender] += amount;

        emit TokensPurchased(
            msg.sender,
            amount,
            cost
        );
    }
}