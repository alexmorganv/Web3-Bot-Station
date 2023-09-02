# ChainPulse Bot Station

ChainPulse Bot Station is a small personal project experimenting with Web3 monitoring bots.

The idea is to have a single place to plug in different Ethereum JSON-RPC endpoints, watch a few contracts, and route simple alerts to the console (or later on to chat tools).

This is **not** production ready and is mostly just a playground for learning and tinkering.

## Goals

- Track basic on-chain events for a handful of contracts
- Allow quick configuration via environment variables
- Provide a simple interface for adding small bot-like scripts
- Keep the codebase minimal and easy to read

## Status

Very early stage. Things will likely move around a lot and break along the way.


## Usage

The project is intentionally bare bones. Rough flow:

1. Copy `.env.example` to `.env` and fill in `RPC_URL`.
2. Optionally set `WATCHED_ADDRESS` if you want log scans.
3. Run `npm install` to pull deps.
4. Run `npm test` to sanity check the tiny samples.
5. Run `npm start` or `node src/cli.js blocks` while experimenting.

There is no persistence layer or queue here; if something interesting
happens you will see it in the console and can copy it somewhere else.
