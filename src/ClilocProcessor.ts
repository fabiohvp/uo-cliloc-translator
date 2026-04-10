import fs from 'fs-extra';
import { ClilocParser } from './ClilocParser.js';
import { ExcelService } from './ExcelService.js';

/**
 * Orchestrates the translation workflow for Cliloc files.
 * Adheres to SOLID:
 * - SRP: Only coordinates the high-level steps.
 * - DIP: Depends on abstractions.
 */
export class ClilocProcessor {
	constructor() {}

	/**
	 * Part 1: Extract source binary and export to Excel for translation.
	 * Only exports non-empty entries to reduce file size.
	 */
	async extractAndExport(sourceFilePath: string): Promise<void> {
		const entries = await this.readSourceEntries(sourceFilePath);
		const nonEmptyEntries = entries.filter(e => e.text && e.text.trim().length > 0);

		const paths = this.getFilePaths();
		await this.exportToExcel(nonEmptyEntries, paths.excelSource);
		console.log(`✨ Exported ${nonEmptyEntries.length} non-empty entries to ${paths.excelSource} (Filtered out ${entries.length - nonEmptyEntries.length} empty ones).`);
		console.log(`⚠️  Now, manually translate ${paths.excelSource} and save it as ${paths.excelTarget}.`);
	}

	/**
	 * Part 2: Import translated Excel and create binary.
	 * Merges translations with the original source file to preserve empty entries.
	 */
	async importAndCreate(excelInputPath: string, binaryOutputPath: string, sourceFilePath: string): Promise<void> {
		// 1. Read original entries to merge into
		const originalEntries = await this.readSourceEntries(sourceFilePath);
		const entryMap = new Map(originalEntries.map(e => [e.id, e]));

		// 2. Read translated entries from Excel
		const translatedEntries = this.importFromExcel(excelInputPath);

		// 3. Update original entries with translations
		let updatedCount = 0;
		for (const translated of translatedEntries) {
			const original = entryMap.get(translated.id);
			if (original) {
				original.text = translated.text;
				updatedCount++;
			}
		}

		console.log(`🔄 Merged ${updatedCount} translations into original structure.`);

		// 4. Create the resulting binary
		await this.createBinaryFile(originalEntries, binaryOutputPath);
		this.logSuccess(binaryOutputPath);
	}

	private async readSourceEntries(filePath: string): Promise<ClilocEntry[]> {
		console.log(`--- Reading source: ${filePath} ---`);
		const buffer = await fs.readFile(filePath);
		const entries = ClilocParser.parse(buffer);
		console.log(`Read ${entries.length} entries.`);
		return entries;
	}

	private async exportToExcel(entries: ClilocEntry[], outputPath: string): Promise<void> {
		console.log(`--- Exporting to Excel: ${outputPath} ---`);
		ExcelService.exportToExcel(entries, outputPath);
	}

	private importFromExcel(inputPath: string): ClilocEntry[] {
		console.log(`--- Importing Translated Excel: ${inputPath} ---`);
		if (!fs.existsSync(inputPath)) {
			throw new Error(`File not found: ${inputPath}. Did you translate it manually?`);
		}
		const entries = ExcelService.importFromExcel(inputPath);
		console.log(`Imported ${entries.length} translated entries.`);
		return entries;
	}

	private async createBinaryFile(entries: ClilocEntry[], outputPath: string): Promise<void> {
		console.log(`--- Creating Binary: ${outputPath} ---`);
		const buffer = ClilocParser.serialize(entries);
		await fs.writeFile(outputPath, buffer);
	}

	public getFilePaths() {
		return {
			excelSource: 'assets/cliloc.enu.xlsx',
			excelTarget: 'assets/cliloc.translated.xlsx',
			binaryOutput: 'assets/Cliloc.translated'
		};
	}

	private logSuccess(outputPath: string): void {
		console.log(`\n✨ Success! File saved to: ${outputPath}`);
	}
}

