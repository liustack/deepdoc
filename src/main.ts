#!/usr/bin/env node

declare const __APP_VERSION__: string;

import { Command } from 'commander';

const program = new Command();

program
    .name('deepdoc')
    .description('Agent CLI tool for Word document generation')
    .version(__APP_VERSION__);

program.parse();
