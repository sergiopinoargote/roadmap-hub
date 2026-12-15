/** JSON for inline <script type="application/json"> blocks: "<" is escaped so content can never close the tag. */
export function safeJson(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
