// 광고 모드 전환 — 테스트 트랙 AAB 와 프로덕션 AAB 를 가른다.
//
//   node tools/set-ads-mode.mjs test   → capacitor.config.json 의 appendUserAgent 에 MSAdsTest 추가
//   node tools/set-ads-mode.mjs real   → 토큰 제거 (저장소 기본값)
//   node tools/set-ads-mode.mjs        → 현재 상태만 출력
//
// 이 앱은 OTA(`server.url` → GitHub Pages)라 테스트 트랙과 프로덕션이 **같은 index.html** 을
// 받는다. 빌드 플래그로 트랙을 가를 수 없고, AAB 마다 달라질 수 있는 신호는 UA 뿐이다.
//
// docs/index.html 의 게이트:
//     const AD_TRACK_TEST = /MSAdsTest/.test(navigator.userAgent)
//     const ADS_ON = ADS_ENABLED && !AD_TRACK_TEST && !!ADMOB_REWARD_REAL
//
// ⚠️ 토큰이 있으면 **광고를 아예 띄우지 않는다.** (테스트 광고도 아니다 — 2026-12-04 규칙)
//    2026-11-02 에 비공개 테스터의 실광고 탭으로 AdMob 계정이 29일 정지됐다. 한 번 더 걸리면 영구 정지다.
//
// 반드시 `npx cap sync android` **앞에서** 실행해야 한다. sync 가 이 값을 안드로이드 에셋으로 복사한다.
// 테스트 AAB 를 만든 뒤에는 `real` 로 되돌릴 것 — 안 되돌리면 프로덕션 빌드가 광고를 안 띄워 수익이 0 이 된다.
import { readFileSync, writeFileSync } from 'node:fs';

const TOKEN = 'MSAdsTest';
const FILE = new URL('../capacitor.config.json', import.meta.url);
const mode = process.argv[2];

const raw = readFileSync(FILE, 'utf8');
const EOL = raw.includes('\r\n') ? '\r\n' : '\n';   // 윈도우에서 줄바꿈만 바뀐 diff 가 생기지 않게
const cfg = JSON.parse(raw);
const ua = (cfg.appendUserAgent ?? '').trim();
const has = ua.split(/\s+/).includes(TOKEN);

const label = (on) => (on ? 'TEST (광고 끔)' : 'REAL (실광고)');

if (mode === undefined) {
  console.log(`광고 모드: ${label(has)}   appendUserAgent=${JSON.stringify(cfg.appendUserAgent ?? null)}`);
  if (has) console.warn('⚠️  지금 상태로 빌드하면 광고가 나가지 않습니다. 프로덕션 AAB 는 real 로 되돌린 뒤 빌드하세요.');
  process.exit(0);
}
if (mode !== 'test' && mode !== 'real') {
  console.error('사용법: node tools/set-ads-mode.mjs [test|real]');
  process.exit(1);
}

// 토큰을 뺀 나머지는 그대로 두고, test 면 토큰을 딱 하나만 붙인다(여러 번 실행해도 중복되지 않는다).
const rest = ua.split(/\s+/).filter((t) => t && t !== TOKEN);
const next = (mode === 'test' ? [...rest, TOKEN] : rest).join(' ');

if (next) cfg.appendUserAgent = next;
else delete cfg.appendUserAgent;

writeFileSync(FILE, (JSON.stringify(cfg, null, 2) + '\n').replace(/\r?\n/g, EOL));
console.log(`광고 모드 → ${label(mode === 'test')}   appendUserAgent=${JSON.stringify(cfg.appendUserAgent ?? null)}`);
console.log('다음: npx cap sync android');
if (mode === 'test') console.warn('⚠️  테스트 AAB 를 만든 뒤 `node tools/set-ads-mode.mjs real` 로 반드시 되돌리세요.');
