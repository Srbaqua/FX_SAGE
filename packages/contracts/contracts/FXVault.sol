// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import {ReentrancyGuard} from "@openzeppelin/contracts/security/ReentrancyGuard.sol";
import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";

/**
 * @title FXVault
 * @notice Holds funds during cross-border FX/yield routing. Only the agent executor
 *         can orchestrate swaps/yield deposits and final payouts.
 */
contract FXVault is ReentrancyGuard, AccessControl {
    bytes32 public constant AGENT_EXECUTOR_ROLE = keccak256("AGENT_EXECUTOR_ROLE");

    struct DepositIntent {
        address sender;
        address srcAsset;
        uint256 amount;
        address recipient;
        uint256 deadline;
        uint8 riskProfile; // 0=conservative,1=balanced,2=aggressive
        bool settled;
    }

    mapping(bytes32 => DepositIntent) public intents;

    event Deposited(bytes32 indexed intentId, address indexed sender, address srcAsset, uint256 amount, address recipient, uint256 deadline, uint8 riskProfile);
    event Executed(bytes32 indexed intentId, address indexed executor);
    event Payout(bytes32 indexed intentId, address indexed recipient, address asset, uint256 amount);
    event EmergencyWithdraw(address indexed requester, address asset, uint256 amount);

    constructor(address admin, address agentExecutor) {
        _grantRole(DEFAULT_ADMIN_ROLE, admin);
        _grantRole(AGENT_EXECUTOR_ROLE, agentExecutor);
    }

    function _computeIntentId(address sender, address srcAsset, uint256 amount, address recipient, uint256 deadline) internal pure returns (bytes32) {
        return keccak256(abi.encode(sender, srcAsset, amount, recipient, deadline, block.number));
    }

    function depositFunds(
        address srcAsset,
        uint256 amount,
        address recipient,
        uint256 deadline,
        uint8 riskProfile
    ) external nonReentrant returns (bytes32 intentId) {
        require(amount > 0, "amount=0");
        require(recipient != address(0), "recipient=0");
        require(block.timestamp < deadline, "deadline passed");
        require(riskProfile <= 2, "invalid risk");

        intentId = _computeIntentId(msg.sender, srcAsset, amount, recipient, deadline);
        DepositIntent storage intent = intents[intentId];
        require(intent.sender == address(0), "intent exists");

        intent.sender = msg.sender;
        intent.srcAsset = srcAsset;
        intent.amount = amount;
        intent.recipient = recipient;
        intent.deadline = deadline;
        intent.riskProfile = riskProfile;

        IERC20(srcAsset).transferFrom(msg.sender, address(this), amount);

        emit Deposited(intentId, msg.sender, srcAsset, amount, recipient, deadline, riskProfile);
    }

    /**
     * @notice Called by off-chain agent to execute swaps/deposits/withdrawals via DEXes.
     *         For MVP, we only emit the event; the actual swaps happen via the agent signer.
     */
    function executeRoute(bytes32 intentId) external onlyRole(AGENT_EXECUTOR_ROLE) {
        DepositIntent storage intent = intents[intentId];
        require(intent.sender != address(0), "unknown intent");
        require(!intent.settled, "settled");
        require(block.timestamp <= intent.deadline, "deadline passed");

        emit Executed(intentId, msg.sender);
    }

    /**
     * @notice Final payout after swaps are complete. Transfers specified asset to recipient.
     */
    function withdrawAndPayout(bytes32 intentId, address payoutAsset, uint256 amount) external nonReentrant onlyRole(AGENT_EXECUTOR_ROLE) {
        DepositIntent storage intent = intents[intentId];
        require(intent.sender != address(0), "unknown intent");
        require(!intent.settled, "settled");

        intent.settled = true;
        IERC20(payoutAsset).transfer(intent.recipient, amount);
        emit Payout(intentId, intent.recipient, payoutAsset, amount);
    }

    /**
     * @notice Safety hatch to return funds to sender before execution.
     */
    function emergencyWithdraw(bytes32 intentId) external nonReentrant {
        DepositIntent storage intent = intents[intentId];
        require(intent.sender == msg.sender || hasRole(DEFAULT_ADMIN_ROLE, msg.sender), "not authorized");
        require(!intent.settled, "settled");

        intent.settled = true;
        IERC20(intent.srcAsset).transfer(intent.sender, intent.amount);
        emit EmergencyWithdraw(msg.sender, intent.srcAsset, intent.amount);
    }
}

