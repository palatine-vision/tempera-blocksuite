import { type ExtensionType, type Schema, type Workspace } from '@blocksuite/store';
type ImportNotionZipOptions = {
    collection: Workspace;
    schema: Schema;
    imported: Blob;
    extensions: ExtensionType[];
};
/**
 * Imports a Notion zip file into the BlockSuite collection.
 *
 * @param options - The options for importing.
 * @param options.collection - The BlockSuite document collection.
 * @param options.schema - The schema of the BlockSuite document collection.
 * @param options.imported - The imported zip file as a Blob.
 *
 * @returns A promise that resolves to an object containing:
 *          - entryId: The ID of the entry page (if any).
 *          - pageIds: An array of imported page IDs.
 *          - isWorkspaceFile: Whether the imported file is a workspace file.
 *          - hasMarkdown: Whether the zip contains markdown files.
 */
declare function importNotionZip({ collection, schema, imported, extensions, }: ImportNotionZipOptions): Promise<{
    entryId: string;
    pageIds: string[];
    isWorkspaceFile: boolean;
    hasMarkdown: boolean;
}>;
export declare const NotionHtmlTransformer: {
    importNotionZip: typeof importNotionZip;
};
export {};
//# sourceMappingURL=notion-html.d.ts.map