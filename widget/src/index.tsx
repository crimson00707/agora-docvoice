import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { DocVoiceProps } from '../index';
import { DocVoicePanel } from './DocVoicePanel';
declare const DOCVOICE_CSS: string;
export function DocVoice(props: DocVoiceProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [root, setRoot] = useState<ShadowRoot>();
  useEffect(() => {
    const host = ref.current!;
    setRoot(host.shadowRoot ?? host.attachShadow({ mode: 'open' }));
  }, []);
  return (
    <div ref={ref} data-docvoice="en">
      {root &&
        createPortal(
          <>
            <style nonce={props.nonce}>{DOCVOICE_CSS}</style>
            <DocVoicePanel key={props.apiUrl} {...props} />
          </>,
          root,
        )}
    </div>
  );
}
