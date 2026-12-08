/* Extra service details (tagline, what's included, delivery steps) are stored
   in the Service's `content` field as JSON, edited in /admin/services.
   Older plain-text content (one feature per line) is still understood. */
export type ServiceDetails = { tagline: string; features: string[]; process: string[] };

export function parseServiceContent(content?: string | null): ServiceDetails | null {
  if (!content || !content.trim()) return null;
  try {
    const d = JSON.parse(content);
    if (d && typeof d === 'object') {
      return {
        tagline: typeof d.tagline === 'string' ? d.tagline : '',
        features: Array.isArray(d.features) ? d.features.filter(Boolean) : [],
        process: Array.isArray(d.process) ? d.process.filter(Boolean) : [],
      };
    }
  } catch {
    /* plain text */
  }
  return { tagline: '', features: content.split('\n').map((l) => l.trim()).filter(Boolean), process: [] };
}

export function serializeServiceContent(d: ServiceDetails): string {
  return JSON.stringify({ tagline: d.tagline.trim(), features: d.features.map((f) => f.trim()).filter(Boolean), process: d.process.map((p) => p.trim()).filter(Boolean) });
}
