#!/usr/bin/env node
import { Command } from "commander";
import chalk from "chalk";

const program = new Command();

program
  .name("nsc")
  .description("Next.js Structure CLI - Generate files for Next.js App Router projects")
  .version("1.0.0");

// Create Service
program
  .command("create:service")
  .description("Generate API service file")
  .requiredOption("--name <name>", "Service name")
  .option("--dir <dir>", "Custom output directory")
  .option("--lang <lang>", "File language: ts or js", "ts")
  .action(async (opts) => {
    const { createService } = await import("../commands/createService.js");
    await createService(opts);
  });

// Create Component
program
  .command("create:component")
  .description("Generate a new React component")
  .requiredOption("--name <name>", "Component name")
  .option("--dir <dir>", "Custom output directory")
  .option("--lang <lang>", "File language: tsx or jsx", "tsx")
  .action(async (opts) => {
    const { createComponent } = await import("../commands/createComponent.js");
    await createComponent(opts);
  });

// Create Page
program
  .command("create:page")
  .description("Generate a new Next.js page (App Router)")
  .requiredOption("--path <path>", "Page route path")
  .option("--dir <dir>", "Custom output directory")
  .option("--lang <lang>", "File language: tsx or jsx", "tsx")
  .action(async (opts) => {
    const { createPage } = await import("../commands/createPage.js");
    await createPage(opts);
  });

// Create Redux Slice
program
  .command("create:slice")
  .description("Generate a Redux Toolkit slice file")
  .requiredOption("--name <name>", "Slice name")
  .option("--dir <dir>", "Custom output directory")
  .option("--lang <lang>", "File language: ts or js", "ts")
  .action(async (opts) => {
    const { createSlice } = await import("../commands/createSlice.js");
    await createSlice(opts);
  });

// Init Config
program
  .command("init")
  .description("Create a default nextjs-structure.config.json file")
  .action(async () => {
    const { initConfig } = await import("../commands/init.js");
    await initConfig();
  });

program.parse(process.argv);
