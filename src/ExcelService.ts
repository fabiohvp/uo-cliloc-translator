import XLSX from 'xlsx';

/**
 * Service for Excel file operations.
 * Separates Excel handling from the main processing logic.
 */
export class ExcelService {
    /**
     * Exports entries to an Excel file with no header.
     */
    static exportToExcel(entries: ClilocEntry[], outputPath: string): void {
        const data = entries.map(e => [e.id, e.text]);
        const worksheet = XLSX.utils.aoa_to_sheet(data);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Cliloc');
        XLSX.writeFile(workbook, outputPath);
    }

    /**
     * Imports entries from an Excel file.
     */
    static importFromExcel(inputPath: string): ClilocEntry[] {
        const workbook = XLSX.readFile(inputPath);
        const sheetName = workbook.SheetNames[0];
        
        if (!sheetName) {
            throw new Error(`No sheets found in Excel file: ${inputPath}`);
        }

        const worksheet = workbook.Sheets[sheetName];
        if (!worksheet) {
            throw new Error(`Worksheet not found in Excel file: ${inputPath}`);
        }

        const rows = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as any[][];

        return rows
            .map(row => ({
                id: Number(row[0]),
                text: String(row[1] || '')
            }))
            .filter(entry => !isNaN(entry.id));
    }
}
