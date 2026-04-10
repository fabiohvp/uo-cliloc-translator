# 🌐 Ultima Online Cliloc Translator

A powerful and efficient tool to extract, translate, and rebuild **Cliloc** files (commonly used in legacy games like Ultima Online). This project automates the exhausting workflow of binary manipulation, allowing you to focus solely on the translation process.

---

## 🚀 Workflow

The translation process is divided into four simple steps. Follow the order below to ensure everything works correctly:

### 1️⃣ Extraction (Extract)
First, extract the text from the original binary file into an editable format (Excel).
```bash
npm run extract
```
*   **Input:** `assets/Cliloc.enu` (must be in the `assets` folder).
*   **Output:** `assets/cliloc.enu.xlsx` containing only non-empty fields to facilitate translation.

### 2️⃣ Manual Translation (Action Required) ✍️
Due to automation restrictions, this step requires a simple manual action:

1.  Access the [Google Translate](https://translate.google.com/?sl=auto&tl=pt&op=docs) website.
2.  Click on the **"Documents"** tab if it is not selected yet.
3.  Select the language you want to translate to (must translate from English).
4.  Upload the generated file: `assets/cliloc.enu.xlsx`.
5.  Wait for the translation to be processed.
6.  Download the translated file and **save it exactly as**: `assets/cliloc.translated.xlsx` in the `assets` folder.

### 3️⃣ Reconstruction (Create)
Finally, integrate the translations back into the original binary format.
```bash
npm run create
```
*   **Input:** `assets/cliloc.translated.xlsx`.
*   **Output:** `assets/Cliloc.translated` (The new binary file ready for use).

### Final Step: Save in Ultima Online Classic folder
Find which Cliloc your client is currently using

1. Create a backup for the current Cliloc (ex. Cliloc.enu -> Cliloc.enu.bak)
2. Copy the translated Cliloc and rename (ex. Cliloc.translated -> Cliloc.enu)
3. Restart the client
---

## 🛠️ Built With

- **TypeScript**: For a type-safe and robust codebase.
- **Node.js**: Runtime environment.
- **XLSX (SheetJS)**: Advanced Excel file manipulation.
- **FS-Extra**: Simplified file system operations.

## 📂 File Structure

- `src/index.ts`: Application entry point.
- `src/ClilocProcessor.ts`: Business logic orchestrator (SOLID).
- `src/ClilocParser.ts`: Binary <-> JSON converter.
- `src/ExcelService.ts`: Excel file handler.

---

## 📋 Requirements

- Node.js v18 or later.
- Original `Cliloc.enu` file in the `assets` folder.

---

> [!TIP]
> The `extract` process automatically removes empty entries to make the Excel file smaller, making the Google Translator process faster and free!
