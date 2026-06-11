// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract GauravGenesisPass {

    enum Tier {
        Explorer,
        Builder,
        Validator
    }

    struct Membership {
        Tier tier;
        uint256 mintedAt;
        bool active;
    }

    mapping(address => Membership)
        public memberships;

    event MembershipMinted(
        address indexed user,
        Tier tier,
        uint256 timestamp
    );

    function mintMembership(
        Tier tier
    ) external {

        memberships[msg.sender] =
            Membership({
                tier: tier,
                mintedAt: block.timestamp,
                active: true
            });

        emit MembershipMinted(
            msg.sender,
            tier,
            block.timestamp
        );
    }

    function getMembership(
        address user
    )
        external
        view
        returns (
            Tier,
            uint256,
            bool
        )
    {
        Membership memory m =
            memberships[user];

        return (
            m.tier,
            m.mintedAt,
            m.active
        );
    }
}