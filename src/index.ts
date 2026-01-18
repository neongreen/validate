#!/usr/bin/env bun

const args = process.argv.slice(2);

if (args.includes('--help') || args.includes('-h')) {
  console.log(`Usage: validate [options]

Options:
  -h, --help     Show this help message
  -v, --version  Show version number
`);
  process.exit(0);
}

if (args.includes('--version') || args.includes('-v')) {
  console.log('0.0.1');
  process.exit(0);
}

console.log('validate CLI');
