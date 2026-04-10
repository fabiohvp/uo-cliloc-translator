/**
 * Handles parsing and serialization of Cliloc binary files.
 * Adheres to SRP by only dealing with the binary format.
 */
export class ClilocParser {
    private static readonly CLILOC_HEADER_SIZE = 6;
    private static readonly ENTRY_ID_SIZE = 4;
    private static readonly ENTRY_FLAG_SIZE = 1;
    private static readonly ENTRY_LENGTH_SIZE = 2;
    private static readonly ENTRY_FIXED_SIZE = ClilocParser.ENTRY_ID_SIZE + ClilocParser.ENTRY_FLAG_SIZE + ClilocParser.ENTRY_LENGTH_SIZE;

    /**
     * Parses a buffer into an array of entries.
     */
    static parse(buffer: Buffer): ClilocEntry[] {
        const entries: ClilocEntry[] = [];
        let offset = ClilocParser.CLILOC_HEADER_SIZE;

        while (offset < buffer.length) {
            const id = buffer.readUInt32LE(offset);
            const flag = buffer.readUInt8(offset + ClilocParser.ENTRY_ID_SIZE);
            const length = buffer.readUInt16LE(offset + ClilocParser.ENTRY_ID_SIZE + ClilocParser.ENTRY_FLAG_SIZE);
            const text = buffer.toString('utf8', offset + ClilocParser.ENTRY_FIXED_SIZE, offset + ClilocParser.ENTRY_FIXED_SIZE + length);

            entries.push({ id, text });
            offset += ClilocParser.ENTRY_FIXED_SIZE + length;
        }

        return entries;
    }

    /**
     * Serializes entries into a binary buffer.
     */
    static serialize(entries: ClilocEntry[]): Buffer {
        const header = Buffer.alloc(ClilocParser.CLILOC_HEADER_SIZE);
        const buffers: Buffer[] = [header];

        for (const entry of entries) {
            const textBuffer = Buffer.from(entry.text, 'utf8');
            const entryHeaderBuffer = Buffer.alloc(ClilocParser.ENTRY_FIXED_SIZE);

            entryHeaderBuffer.writeUInt32LE(entry.id, 0);
            entryHeaderBuffer.writeUInt8(0, ClilocParser.ENTRY_ID_SIZE); // Flag is usually 0
            entryHeaderBuffer.writeUInt16LE(textBuffer.length, ClilocParser.ENTRY_ID_SIZE + ClilocParser.ENTRY_FLAG_SIZE);

            buffers.push(entryHeaderBuffer, textBuffer);
        }

        return Buffer.concat(buffers);
    }
}
