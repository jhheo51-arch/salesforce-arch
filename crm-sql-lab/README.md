# Salesforce SQL · SOQL · Apex 학습실

가상 CRM 자료를 사용해 SQL을 익히고, SOQL과 Apex를 Salesforce 개발 조직에서 직접 연습하는 개인 교육 프로젝트입니다. 각 과정의 실행 환경과 완료 상태를 구분합니다.

## 현재 상태

| 과정 | 실행 환경 | 상태 |
|---|---|---|
| SQL 001~070 | 브라우저의 SQLite 실행기 | 학습실에서 직접 실행하고 예상 결과와 비교합니다. 자료와 기록은 브라우저 및 다운로드 파일에 저장됩니다. |
| SOQL 071~080 | 학습자가 선택한 Salesforce Developer Edition | 문제·풀이 안내를 제공하며, 학습자가 직접 실행하고 결과를 기록합니다. 자동 실행이나 자동 채점은 없습니다. |
| Apex 081~100 | Salesforce Developer Edition | 클래스와 테스트 과제를 제공합니다. 조직에 저장하고 직접 실행한 로그가 있어야 실행 완료로 볼 수 있습니다. |
| Salesforce 네이티브 학습실 | 아직 구현하지 않음 | 향후 LWC 화면, Apex 서비스, 권한과 테스트를 붙일 수 있도록 [확장 설계](salesforce/README.md)를 정리했습니다. |

## 시작하기

1. [통합 학습 흐름](STUDY-FLOW.md)에서 웹 학습 또는 로컬 설치를 고릅니다.
2. [브라우저 학습실](https://jhheo51-arch.github.io/salesforce-arch/crm-sql-lab/learning-room/dist/)에서 첫 연습을 하고 001번으로 진행합니다.
3. 설치부터 익히려면 [첫날 안내](bootcamp-100/START-HERE.md)를 따릅니다.
4. 매일의 풀이와 제출 절차는 [부트캠프 안내](bootcamp-100/README.md)에서 확인합니다.
5. 100문제 뒤에는 [심화 24과제와 프로젝트 2개](advanced/README.md)를 진행합니다.

## 폴더 안내

| 경로 | 역할 |
|---|---|
| learning-room/ | 정적 브라우저 학습실의 수정 원본, 생성 자료와 검증 기록 |
| bootcamp-100/ | 70 SQL, 10 SOQL, 20 Apex 문제와 가상 데이터, 풀이, 제출물 |
| advanced/ | 운영 실패 사례, 심화 과제, 프로젝트와 준비도 관문 |
| 01-first-response/ | 상담 첫 응답 시간 분석 실습 |
| 02-duplicate-review/ | 고객 중복 판정 기준 비교 실습 |
| 03-case-handoff/ | 상담 담당팀 이관 분석 실습 |
| salesforce/ | 미래 Salesforce 네이티브 확장 설계. 현재 실행 코드는 없음 |
| STUDY-FLOW.md | 처음 실행부터 풀이 저장까지의 단계 안내 |

기존 폴더 경로를 유지해 교재 내 상대 링크와 GitHub Pages 주소가 깨지지 않도록 했습니다. 제출 폴더의 정답과 원본은 학습자 기록으로 덮어쓰지 않습니다.

## 확장 원칙

SQL 문제는 SQLite에서 실행되는 현재 경로를 유지합니다. Salesforce는 관계형 SQL 실행기가 아니므로 Apex에 임의 SQL 실행 기능을 만들지 않습니다. 미래 LWC/Apex 경로는 학습 과정·SOQL/Apex 과제·진도 기록을 Salesforce 안에서 제공하는 선택적 모듈입니다.

구현 전 보안 범위, 사용자 권한, 데이터 모델, 수용 기준과 테스트를 먼저 정하고, 실제 Developer Edition에서 검증한 뒤 상태를 갱신합니다. 상세한 목표 구조와 단계별 인수 기준은 [Salesforce 네이티브 확장 설계](salesforce/README.md)를 참고하세요.

## 사용 범위와 제한

- 모든 고객·문의·예약·정책은 가상 자료입니다.
- 학습 결과는 실무 투입 자격이나 운영 성과를 증명하지 않습니다.
- 브라우저의 풀이와 진도는 Salesforce 계정에 자동 저장되지 않습니다.
- 자동 배포, Marketing Cloud 발송, 기업 운영 시스템 연동은 제공하지 않습니다.
- 과정별 정답 및 실제 검증 범위는 각 안내와 [검증 기록](learning-room/VERIFICATION.md)을 확인하세요.

상세한 자료 출처, 과제별 안내와 실행 방법은 각 과정 README에 유지합니다.
