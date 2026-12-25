import type { ReactElement } from 'react';
export interface DocVoiceProps {
  apiUrl?: string;
  locale?: 'en';
  /** Use the canonical English docs path when the host uses custom routes. */
  pagePath?: string;
  pageTitle?: string;
  /** Resolve an official citation to the host's equivalent URL. */
  citationHref?: (officialUrl: string) => string;
  /** Return true when the host took care of the in-page scroll. */
  onLocate?: (officialUrl: string) => boolean;
  /** Optional for hosts with a nonce-based style policy. */
  nonce?: string;
}
export declare function DocVoice(props: DocVoiceProps): ReactElement;
