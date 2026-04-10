import { ClilocProcessor } from './ClilocProcessor.js';

// Configuration
const CONFIG = {
	sourceFile: './assets/Cliloc.enu',
};

async function main(): Promise<void> {
	const args = process.argv.slice(2);
	const mode = args[0];

	try {
		const processor = new ClilocProcessor();
		const paths = processor.getFilePaths();

		if (mode === '--extract') {
			console.log("--- Extracting Cliloc and Exporting to Excel ---");
			await processor.extractAndExport(CONFIG.sourceFile);
		} else if (mode === '--create') {
			console.log("--- Importing Excel and Creating Binary ---");
			// Using the filenames defined in paths
			await processor.importAndCreate(paths.excelTarget, paths.binaryOutput, CONFIG.sourceFile);
		} else {
			console.log("--- Ultima Online Cliloc Translator (Manual Mode) ---");
			console.log("Usage:");
			console.log("  npm run extract -> Step 1: Parses Cliloc.enu and creates Cliloc.enu.xlsx");
			console.log("  (Manual)        -> Step 2: Translate Cliloc.enu.xlsx and save as Cliloc.translated.xlsx");
			console.log("  npm run create  -> Step 3: Parses Cliloc.translated.xlsx and creates Cliloc.translated binary");
		}

	} catch (error) {
		console.error("FATAL ERROR:", error);
		process.exit(1);
	}
}

main();


