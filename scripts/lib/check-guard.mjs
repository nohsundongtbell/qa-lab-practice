/**
 * check 스크립트를 실행할 때 먼저 불러오는 안전장치(`node --import`).
 * 채점기가 예외로 죽으면 Node 는 오류를 stderr 에만 남기고 stdout 에는 아무것도 쓰지 않는다.
 * 그러면 학습자는 "0/1 과제 통과"만 보고 이유를 모른다. 예외를 [실패] 줄로 바꿔 stdout 에 출력한다.
 */
import { formatResult } from './check-kit.mjs'

/** 예외 → 출력 문자열. 첫 줄만 쓴다 (스택은 stderr 에 그대로 남는다). */
export function crashReport(err) {
  const first = String(err?.message ?? err ?? '').split('\n')[0].trim() || '알 수 없는 오류'
  return formatResult({
    passed: false,
    message: '채점 중 오류가 나서 채점을 끝내지 못했습니다',
    details: [first],
    hints: ['대상 앱이 실행 중인지(`npm run up`)와 Docker 상태를 확인한 뒤 다시 채점하세요. 계속 같은 오류가 나면 이 메시지와 함께 알려 주세요.'],
  })
}

function onCrash(err) {
  console.log(crashReport(err))
  console.error(err)
  process.exit(1)
}

process.on('uncaughtException', onCrash)
process.on('unhandledRejection', onCrash)
