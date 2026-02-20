# LoopQA Playwright Evaluation

This repository contains automated UI tests for the LoopQA evaluation project using Playwright and TypeScript.

## Tech Stack
- Playwright
- TypeScript
- Node.js

## Project Structure
- tests/loopqa.spec.ts – Main test file
- tests/data/cases.json – Test data
- playwright.config.ts – Playwright configuration

## Features
- Data-driven testing using JSON
- Verification of task presence in correct column
- Tag validation
- Cross-browser ready configuration

## How to run tests

Install dependencies:
npm install

Run tests:
npx playwright test

View report:
npx playwright show-report

## Result
All test cases passed successfully.

## Author
Lalitha Sri Kakarala
