# English DocVoice extraction checks

Reference build [2fda8a6](https://github.com/crimson00707/docs-portal/tree/2fda8a6c1e9cfb3e1cac25f4f56724642ed04cba). The reference checkout was kept intact. A second copy of the English site excluded the original panel, voice client, settings and server. The copy installed the local React package and used the standalone service.

| Check | Observed result |
| --- | --- |
| English text conversations | Both services completed all 58 requests in the same 10 groups. Answer strings and ordered citation paths including field fragments matched on all 58. Of these, 53 returned sources. The other five were clarification or scope checks. |
| Desktop UI | Desktop opening and first answer screenshots at 1320 × 820 matched pixel for pixel in headless Chrome 139.0.7258.67 on macOS with reduced motion. |
| Narrow UI | At 390 × 720 the panel measured 366 × 670 in both builds. No pixel differed by more than four RGB levels per channel. This was viewport emulation. |
| Host interaction | Checked selection before opening, audio settings, new chat, field follow-up, external citation URL and Show on page. Both portal builds resolved the v2 join field to the portal's idle_timeout highlight. |
| Voice integration | RTC and captions scripts returned HTTP 200. Prepared and released a call on each new server. A simulated streaming callback switched topics and retained its source after returning to text. No microphone, audio or interruption quality claim. |

Both host builds received HTTP 403 for the same four CDN font files and used fallback fonts. Other browsers, font availability, other models, future changes to the remote MCP and every possible documentation question are outside this comparison. The comparison measures parity with the reference, not correctness of every answer.
