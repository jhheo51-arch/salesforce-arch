# Jaehyeok Heo | Salesforce CRM & Platform

Salesforce CRM 캠페인 운영, 플랫폼 실습, 데이터 기반 판단을 업무 문제와 연결해 설계·구현하고 확인 범위와 한계를 함께 기록하는 포트폴리오입니다.

**[사이트 홈](https://jhheo51-arch.github.io/salesforce-arch/)**　|　**[Salesforce Library](https://jhheo51-arch.github.io/salesforce-arch/docs/intro)**　|　**[Projects](https://jhheo51-arch.github.io/salesforce-arch/projects)**　|　**[5x Certified](https://jhheo51-arch.github.io/salesforce-arch/certifications)**

사이트 소스와 주제별 문서는 `site/`에, 세 가지 운영 검증 프로젝트와 구현 근거는 저장소 루트에 있습니다.

## 대표 프로젝트: Salesforce CRM에서 잘못된 통과를 막는 운영 검증

**견적은 3판인데 발송할 이메일은 2판이라면?** 화면의 통과 표시를 믿고 발송하지 않도록, Salesforce 서버가 최신 데이터를 다시 검사하고 보류 근거를 남기게 만들었습니다. 같은 원칙을 시승 명단과 해외법인 규칙 변경에도 적용했습니다.

**[프로젝트 페이지와 구현 근거](https://jhheo51-arch.github.io/salesforce-arch/projects)**　|　**[시승 대조 대표 사례](salesforce/시승_대표사례_20261208_v1.md)**　|　**[Developer Edition 시연 캡처](https://github.com/jhheo51-arch/salesforce-arch/tree/master/salesforce-demo-20261208-v1)**

> 공개 Projects 페이지는 프로젝트 개요와 구현 근거를 보여 줍니다. 로그인 없는 실시간 Salesforce 데모는 현재 제공하지 않습니다. 화면 소스는 아래 저장소 폴더에서 확인할 수 있고, 캡처는 Developer Edition에서 실행한 정지 이미지입니다.

## 운영 판단 3가지

| 아이템 | 잘못 통과할 뻔한 상황과 조치 | 체험 / 구현 근거 |
|---|---|---|
| **1. MC 발송 사전 검증** | 이메일에 2판 옵션이 남았습니다. 번호만 3판으로 고쳐도 보류하고, 본문을 다시 만든 뒤 재검사합니다. | [화면 소스](https://github.com/jhheo51-arch/salesforce-arch/tree/master/mc-review-20261208-v1) / [서버 검증](salesforce/MC_README.md) |
| **2. 시승 안내 명단 대조** | 이전 예약이 CRM에 남아 있습니다. 중복 수신을 걸러내고 현재 예약만 확정합니다. | [화면 소스](https://github.com/jhheo51-arch/salesforce-arch/tree/master/test-drive-review) / [수신 검증](salesforce/TD_INBOUND.md) |
| **3. 법인별 변경 영향 검사** | 일본 규칙 변경이 인도네시아 일정까지 바꿉니다. 영향을 보류하고 규칙 수정 후 재검사합니다. | [화면 소스](https://github.com/jhheo51-arch/salesforce-arch/tree/master/change-impact-review) / [서버 검증](salesforce/CI_README.md) |

세 화면은 **보류 사유, 다음 조치, 재검사 결과와 최초 보류 이력**을 보여줍니다. 입력이 바뀌면 이전 통과 상태는 서버에서 다시 유효성을 확인합니다.

이 사례는 디지털 마케팅, 고객 데이터, 예약·서비스 흐름에서 발생할 수 있는 CRM 운영 문제를 개인 실습으로 다룹니다. 공개 CRM 자료에서 문제 유형을 참고했으며 특정 회사의 내부 시스템이나 운영 규칙을 재현하지 않습니다.

## 업무 역량과 구현 증거

| 역량 | 저장소에서 확인할 근거 |
|---|---|
| CRM 시스템 개발 | [Visualforce 화면과 Apex 서버 판정](salesforce/force-app/main/default/) 및 최신 데이터 재검사 |
| CRM 시스템 운영 | 보류 사유, 수정안, 재검사와 최초 이력 보존을 다룬 [시승 대조 대표 사례](salesforce/시승_대표사례_20261208_v1.md) |
| 고객 데이터 관리와 분석 | 표준 Contact와 Campaign을 이용한 명단 대조, 중복·늦은 버전·추출 누락 검토 |
| 요구사항과 인터페이스 | [예약 수신 계약과 재전송 검증](salesforce/TD_INBOUND.md)의 요청 식별, 중복 방지와 실패 처리 |

특정 채용공고의 직무 요구와 프로젝트 대응표는 [지원처별 직무 매핑 보관 문서](https://jhheo51-arch.github.io/salesforce-arch/role-fit-hyundai-autoever)로 분리했습니다.

**Salesforce 제품 범위:** 2번은 표준 `Contact`를 사용하고, 확정된 가상 명단을 표준 `Campaign`과 `CampaignMember`에 검토 완료 상태로 연결합니다. 이는 Developer Edition에서 확인한 표준 CRM 객체 사용 경험입니다. 실제 Sales Cloud 운영 경력이나 Marketing Cloud 발송 경험으로 표현하지 않습니다.

## 실제로 구현한 범위

- **화면:** 세 개의 Visualforce 페이지에 HTML/CSS/JavaScript로 작업 화면을 만들었습니다. 버튼은 Visualforce JavaScript Remoting으로 Apex를 호출합니다. LWC 구현은 아닙니다.
- **서버 판정:** Apex가 최신 레코드를 다시 조회해 검사와 저장을 결정합니다. 화면에 표시된 예전 통과 상태만으로 승인하거나 확정하지 않습니다.
- **데이터와 연계:** 1번의 견적은 표준 Quote가 아닌 사용자 정의 `MC_Quote__c`입니다. 2번은 표준 `Contact`, `Campaign`, `CampaignMember`와 인증된 Apex REST 예약 수신을 사용합니다. 3번은 가상 예약 레코드에 규칙을 실행해 법인별 영향을 검사합니다.
- **이력:** 보류, 수정, 재검사와 오래된 판정의 거절 근거를 Salesforce 객체에 저장합니다. [1번](salesforce/MC_README.md), [2번](salesforce/TD_INBOUND.md), [3번](salesforce/CI_README.md)의 객체와 확인 절차는 각 문서에 적었습니다.

Visualforce를 택한 이유는 공개 미리보기와 비슷한 화면 구조를 Developer Edition에도 제공하면서 Apex 서버 판정을 직접 연결하기 위해서입니다. 이 선택이 LWC 경험을 증명하지는 않습니다. 새 구축 환경에서 LWC가 요구된다면 화면을 다시 구현하고 서버의 판정 규칙을 재사용해야 합니다.

## 실무자가 바로 물을 질문

| 질문 | 현재 답 | 다음에 확인할 것 |
|---|---|---|
| **CRM 개발자: 권한과 동시 요청은 안전한가요?** | `with sharing`, 객체/필드 조회 권한 확인, 최신 입력 재검사와 오래된 판정 거절을 구현했습니다. | 실제 역할별 권한, 다중 사용자 충돌, 대량 처리와 장애 복구는 검증해야 합니다. |
| **MC 운영자: 실제 발송 직전 데이터인가요?** | CRM의 가상 고객과 견적 레코드는 실제 Salesforce에 저장해 조회합니다. 이메일 옵션과 본문도 검사합니다. | MC 대상 명단과 렌더링된 이메일은 가상입니다. 실제 MC 추출 결과와 발송 직전 콘텐츠 연결이 필요합니다. |
| **현지 운영자: 예약 재수신이 중복을 만들지 않나요?** | 가상 외부 발신기로 실패 후 재수신, 중복 방지와 늦은 버전 무시를 확인했습니다. 명단 확정 뒤 표준 Campaign에 고객을 중복 없이 연결합니다. | 실제 딜러 시스템의 입력 계약, 통합 사용자와 추출 완료 증적이 필요합니다. |
| **배포 책임자: 3번 통과가 운영 배포 승인인가요?** | 기술 검증 통과와 근거를 기록합니다. | 실제 규칙 버전, 배포 절차 및 승인 권한과의 연결은 구현하지 않았습니다. |

## 결과 검토와 사용 제한

2026-12-08 Developer Edition에서 세 아이템의 보류, 수정, 서버 재검사와 최초 이력 보존을 확인했습니다. [Developer Edition 시연 캡처](https://github.com/jhheo51-arch/salesforce-arch/tree/master/salesforce-demo-20261208-v1)에서 화면 이미지를 열 수 있습니다. 이는 **실습 흐름의 동작 확인**이며 실제 운영자 사용성이나 회사 업무 효과를 검증한 결과는 아닙니다.

2번의 새 가상 작업에서는 확정 후 비활성 표준 Campaign 1건에 검토 완료 Contact 2명을 연결했고, 같은 확정을 다시 요청해도 CampaignMember 2건과 확정 이력 1건을 유지했습니다. Apex 자동 검사 34개가 통과했습니다. [시승 대표 사례](salesforce/시승_대표사례_20261208_v1.md)의 기존 캡처는 표준 Campaign 연결을 추가하기 전 장면이며, 새 연결은 [서버 검증 문서](salesforce/TD_INBOUND.md)에 구분해 기록했습니다.

**검사 범위:** [GitHub Actions](.github/workflows/data-recovery-review.yml)는 공개 화면의 Node 판정 검사와 데이터 복구 검사를 실행합니다. 공개 CRM 판정 회귀 검사 26개가 통과했습니다. Salesforce의 Apex 검사 클래스는 Developer Edition에서 별도로 실행해 [연결판 검증 기록](salesforce/README.md)에 남겼습니다. **현재 CI는 Apex 검사를 실행하지 않으므로** GitHub의 초록색 검사 표시만으로 Salesforce 서버 검증이 끝났다고 해석하지 않습니다. 역할별 권한, 다중 사용자와 대량 처리도 미검증입니다.

고객, 예약, 견적과 업무 규칙은 가상입니다. 실제 Marketing Cloud 발송, 실제 딜러 시스템 수신, 운영 환경 배포는 수행하지 않습니다. 공개 미리보기의 기록은 새로 고침하면 초기화되며, Salesforce 연결판의 판정 이력과 다릅니다.

앞으로는 2번의 실제 예약 입력 계약과 권한 격리, 3번의 규칙 버전과 배포 단계를 먼저 검증해야 합니다. 1번의 실제 MC 추출과 이메일 렌더링 연동은 라이선스가 필요한 별도 범위입니다. 그때도 **잘못된 입력 보류, 수정 후 재검사, 최초 근거 보존과 오래된 통과 차단**을 완료 기준으로 유지하겠습니다.

## 실행과 관련 자료

로컬 공개 미리보기는 저장소 루트에서 `python -m http.server 8766 --bind 127.0.0.1`을 실행한 뒤 `http://127.0.0.1:8766/`에서 엽니다. 판정 검사는 `node --test mc-review-20261208-v1/validation.test.cjs mc-review-20261208-v1/expiry.test.cjs shared/reservation.test.cjs`로 실행합니다. Salesforce 연결판의 설치와 검증 절차는 [1번](salesforce/MC_README.md), [2번](salesforce/TD_INBOUND.md), [3번](salesforce/CI_README.md)에 있습니다.

추가 실습인 [데이터 복구 검수](data-recovery-review/README.md)는 Salesforce와 연결하지 않았습니다. [SQL 학습실](crm-sql-lab/learning-room/README.md)은 별도 학습 자료입니다. 최신 PRD와 이전 판의 구분은 [기획 문서 안내](planning/README.md)에 있습니다. 기획부터 구현까지의 이전 상세 기록은 [보관 문서](archive/README_상세기록_20261208_v1.md)에 남겼습니다.


## 사이트와 저장소 구성

- `site/` — 개인 사이트 소스, About·Projects·5x Certified, Marketing Cloud Engagement·Platform·FSC·Agentforce·Tableau 문서. [로컬 실행과 배포 안내](site/README.md)
- 저장소 루트 — CRM 운영 검증 프로젝트, Salesforce 구현 근거와 실행 자료. 가상 미리보기·Developer Edition 실습·문서 기반 설계를 각각 표시합니다.
- [GitHub Pages 사이트](https://jhheo51-arch.github.io/salesforce-arch/)는 `site/` 변경 시 자동 빌드·배포됩니다.
- 지원처에 맞춰 만든 과거 직무 매핑은 사이트의 [보관 문서](https://jhheo51-arch.github.io/salesforce-arch/role-fit-hyundai-autoever)에 분리했습니다.
