// Fixed English portal routes only. Never read a path provided by a model or browser.
const media = 'realtime-media/';
export const routes: [RegExp, string][] = [
  [
    /(?:invit|add).*?(?:member|teammate)|teams and members/i,
    'introduction/members-roles',
  ],
  [
    /(?:web.*screen shar|screen shar.*web).*(?:faq|issue|troubleshoot)|troubleshoot.*screen shar.*web/i,
    'api-reference/faq/quality/web_screen_share_issues',
  ],
  [
    /screen[ -]?shar|shar(?:e|ing).*screen/i,
    'realtime-media/rtc/build/capture-and-render-video/screen-sharing',
  ],
  [
    /(?:pre[ -]?call|recall|before joining).*?(?:test|network)|network test.*before joining/i,
    'realtime-media/rtc/build/manage-connection-and-quality/pre-call-tests',
  ],
  [
    /geofenc|geographic region|restrict.*region/i,
    'realtime-media/rtc/build/manage-connection-and-quality/geofencing',
  ],
  [
    /mut(?:e|ing).*?(?:microphone|mic |audio)|volume control/i,
    'realtime-media/rtc/build/control-audio-and-devices/volume-control-and-mute',
  ],
  [
    /cloud proxy.*(?:migrat|subnet)|subnet.*cloud proxy/i,
    'realtime-media/rtc/reference/cloud-proxy-migration-guide',
  ],
  [
    /(?:call|audio|hearing).*echo|echo.*(?:video|call|speaker)/i,
    'api-reference/faq/quality/echo',
  ],
  [
    /(?:own|existing|custom).*?(?:language model|llm)|(?:llm|language model).*?(?:integrat|reuse)/i,
    'ai/v2/build/custom-model-integration/custom-llm',
  ],
  [
    /asr keywords|mishear|recognition.*(?:name|terminology|keyword)/i,
    'ai/build/shape-the-conversation/asr-keywords',
  ],
  [/\bagora skills\b/i, 'introduction/agora-skills'],
  [/\b(?:agora )?mcp\b/i, 'introduction/agora-mcp'],
  [/firewall/i, 'introduction/firewall'],
  [
    /token.*(?:expir|renew)|renew.*token/i,
    `${media}rtc/build/authenticate-users/authentication-workflow`,
  ],
  [/app id|app certificate|console setup/i, 'introduction/console-setup'],
  [
    /agent studio|without (?:writing )?(?:integration )?code|no.code/i,
    'ai/studio/index',
  ],
  [/device kit|physical voice assistant/i, 'ai/device-kit/index'],
  [
    /call inspector/i,
    `${media}agora-analytics/build/explore-and-analyze-data/call-search`,
  ],
  [/deepgram/i, 'ai/models/asr/deepgram'],
  [
    /agent.*webhook|webhook.*agent|notifications?.*agent events/i,
    'ai/build/handle-runtime-events/webhooks',
  ],
  [
    /interrupt|background speech/i,
    'ai/build/shape-the-conversation/interrupt-agent',
  ],
  [
    /voice agent.*audio|audio (?:quality|setup|settings).*agent/i,
    'ai/best-practices/audio-setup',
  ],
  [
    /agent.*python sdk|python sdk.*agent/i,
    'api-reference/api-ref/server-sdk/python',
  ],
  [/voice agent.*release|release.*voice agent/i, 'ai/v2/release-notes'],
  [
    /platform.*(?:agent|session)|(?:agent|session).*conversational ai platform/i,
    'ai/get-started/start-stop-agent',
  ],
  [/voice agent quickstart/i, 'ai/v2/get-started/quickstart'],
  [
    /cloud recording.*(?:price|pricing|bill|charg|cost)|(?:price|pricing|bill|charg|cost).*cloud recording/i,
    `${media}cloud-recording/reference/pricing`,
  ],
  [
    /cloud recording.*(?:rest|start|stop|acquire)|(?:start|stop|acquire).*cloud recording/i,
    `${media}cloud-recording/rest-quickstart`,
  ],
  [
    /agora analytics|call quality|poor quality|calls? (?:keep )?freez/i,
    `${media}agora-analytics/product-overview`,
  ],
  [
    /interactive whiteboard|whiteboard|shared (?:canvas|drawing)|draw.*canvas/i,
    `${media}whiteboard/index`,
  ],
  [
    /flexible classroom|ready.made classroom/i,
    `${media}flexible-classroom/product-overview`,
  ],
  [
    /(?:live|real.time) (?:captions|subtitles|transcription)|speech.to.text/i,
    `${media}speech-to-text/index`,
  ],
  [
    /on.premise recording|recordings?.*own (?:linux )?server/i,
    `${media}on-premise-recording/index`,
  ],
  [/media pull|external .*stream into/i, `${media}media-pull/index`],
  [/media push|broadcast.*rtmp/i, `${media}media-push/index`],
  [/media gateway|rtmp gateway/i, `${media}rtmp-gateway/index`],
  [/cloud transcoding|mix .*video feeds/i, `${media}transcoding/index`],
  [/extensions marketplace/i, `${media}marketplace/index`],
  [/\biot\b/i, `${media}iot/product-overview`],
  [
    /server gateway|rtc server sdk|linux server.*rtc channel/i,
    `${media}rtc-server-sdk/index`,
  ],
  [/\b(signaling|rtm)\b/i, `${media}rtm/index`],
  [/agora chat|group chats?/i, `${media}im/index`],
  [/cloud recording/i, `${media}cloud-recording/index`],
];
