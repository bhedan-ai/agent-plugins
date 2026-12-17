These show the shape of a good question; do not copy them word for word.
Reference list and edition: OWASP Smart Contract Top 10 2026 (check the edition before relying on it)
Test targets: Foundry or Hardhat tests, including fork tests for on-chain behaviour

# Smart contracts: question examples

Replace the language, framework and contract feature with the user's real one. Each good question names one weakness, the stack and the feature. The situation is shown in brackets before each good question. Bad questions show a common mistake with the reason in brackets.

## 1. Upgradeable proxy initializer (proxy and upgradeability)

Good [build]:
- "In Solidity with Foundry, how do I protect an upgradeable proxy's initializer from being called by an attacker, and how do I test it?"

Good [fix-finding]:
- "A scan reported proxy and upgradeability risk in an upgradeable Solidity proxy contract whose initializer can be called by anyone after deployment. How do I confirm it is real, fix it, and test the fix?"

Good [verify]:
- "In Solidity, an upgradeable proxy calls its initializer only from the proxy constructor. Is that enough to prevent an attacker from initializing the implementation contract, and how do I test it?"

Bad: "In Solidity, is my proxy contract safe? [here are 150 lines of the contract]" [long code; describe the contract in words instead]

## 2. Withdrawal sends ETH before updating balance (reentrancy)

Good [build]:
- "In Solidity, how do I prevent reentrancy when a withdraw function sends ETH to the caller before updating the balance, and how do I test it with Foundry?"

Good [review]:
- "In Solidity, a change adds a public function that calls an external contract and then writes to a mapping used for balances. Which reentrancy weakness should I check for, and how do I test it?"

Bad: "In Solidity, how do I prevent reentrancy, integer overflow and access control bugs in my vault?" [three weaknesses; ask one at a time]

## 3. Privileged mint and admin functions (access control)

Good [verify]:
- "In Solidity, a mint function checks tx.origin against the deployer address. Is that enough to prevent access control problems, and how do I test it?"

Good [change]:
- "In a Solidity ERC-20 token, an existing transfer function currently lets only the token holder move their tokens. I am changing it to also allow an approved operator address set by the holder. What access control risk does this add, and how do I test that the existing protection still holds?"

Bad: "In Solidity, how do I add onlyOwner to every function?" [asks for a mechanical fix, no weakness named, no test]

## 4. Collateral priced from one pool (price oracle manipulation; flash-loan attacks)

Good [fix-finding]:
- "A scan reported price oracle manipulation in a Solidity lending contract that reads the pool's spot price from a single DEX pool. How do I confirm it is real, fix it, and test the fix?"

Good [verify]:
- "In Solidity, a lending contract values collateral using the pool's instantaneous price from one DEX, with a check that the price is above zero. Is that enough to prevent price oracle manipulation, and how do I test it?"

Good [review]:
- "In a Solidity lending protocol, a change adds a flash-loan function that sends all pool liquidity in one transaction if it is repaid in a callback. Which flash-loan attack weakness should I check for, and how do I test it?"

Bad: "How do I use a decentralized price oracle?" [no language or stack, no weakness named, no test]

## 5. Arithmetic during a compiler upgrade (arithmetic errors)

Good [migrate]:
- "In Solidity, I am moving a rewards contract from Solidity 0.7 to 0.8 and adding unchecked blocks to save gas. How do I keep arithmetic errors from being reintroduced, and how do I test it?"

Good [verify]:
- "In Solidity 0.8, a fee calculation casts an unsigned balance to uint128 without a bounds check. Is that enough to prevent arithmetic errors, and how do I test it?"

Bad: "In Solidity, will 0.8 catch all overflow bugs?" [asks for a yes or no, no feature or test]

## 6. External calls and caller-supplied addresses (unchecked external calls; input validation)

Good [verify]:
- "In Solidity, a payout function calls an external token contract with a low-level call and ignores the returned boolean. Is that enough to prevent unchecked external call problems, and how do I test it?"

Good [change]:
- "In a Solidity escrow contract, an existing release function currently requires a non-zero amount and pays the stored buyer. I am changing it to accept an arbitrary recipient address from the caller. What input validation risk does this add, and how do I test that the existing protection still holds?"

Bad: "In Solidity, how do I use call instead of transfer?" [a syntax question, no weakness named, no test]

## 7. Staking and auction rules (business logic)

Good [fix-finding]:
- "A bug bounty report says a Solidity staking contract pays rewards for a deposit that is withdrawn in the same block. How do I confirm it is real, fix it, and test the fix?"

Good [review]:
- "In a Solidity auction contract, a change lets the seller withdraw a bid after the auction ends and before the winner claims it. Which business logic weakness should I check for, and how do I test it?"

Bad: "In Solidity, is my staking logic correct?" [no weakness named, no feature details, no test]

## Never in a question

Passwords, API keys, tokens, webhook secrets, private keys, internal host names, IP addresses, URLs of the user's systems, customer names, email addresses or other personal data, and long code. Describe them in words: "a function argument", "the deployer private key", "a 40-line withdrawal function that calls an external address".
