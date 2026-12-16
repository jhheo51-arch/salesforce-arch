import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './index.module.css';

const projects = [
  { name: 'CRM LOOP', type: 'CRM strategy · public transaction data', description: '재방문 대상과 비교군을 설계하고, 캠페인 효과를 어떤 기준으로 판단할지 정리했습니다.', href: 'https://github.com/jhheo51-arch/crm-loop' },
  { name: 'SFMC 미발송 진단', type: 'Marketing Cloud Engagement · operating design', description: '발송 대상과 미발송 사유를 대조해 유지할 제외와 수정 가능한 오류를 구분하는 절차를 설계했습니다.', href: 'https://github.com/jhheo51-arch/jhheo51-arch/tree/main/portfolio/salesforce-mc-crm' },
  { name: 'Aurora Owners 360', type: 'Salesforce Flow · development org', description: '안전 문의 접수와 담당자 이관 흐름을 구현하고 개발 환경에서 확인한 범위를 기록했습니다.', href: 'https://github.com/jhheo51-arch/aurora-owners-360' },
];

export default function Home() {
  return (
    <Layout title="Salesforce CRM & Platform" description="Jaehyeok Heo의 Salesforce CRM, Marketing Cloud, Platform 프로젝트와 실습 근거">
      <main>
        <header className={styles.hero}>
          <div className="container">
            <p className={styles.eyebrow}>JAEHYEOK HEO · SALESFORCE CRM & PLATFORM</p>
            <h1>고객과 업무의 흐름을<br className={styles.desktopBreak} /> Salesforce로 연결합니다.</h1>
            <p className={styles.lead}>CRM 캠페인 운영, 고객 데이터, Salesforce 플랫폼을 실제 업무 질문과 연결해 설계하고 확인한 내용을 기록합니다.</p>
            <div className={styles.actions}>
              <Link className="button button--primary button--lg" to="/projects">프로젝트 보기</Link>
              <Link className="button button--outline button--lg" to="/docs/intro">Salesforce 문서 보기</Link>
            </div>
          </div>
        </header>
        <section className={`container ${styles.section}`}>
          <div className={styles.sectionHeading}>
            <p className={styles.eyebrow}>SELECTED WORK</p>
            <h2>근거가 있는 프로젝트</h2>
            <p>기획, 합성 데이터, 개발 환경에서 확인한 범위를 구분해 공개합니다.</p>
          </div>
          <div className={styles.projectGrid}>
            {projects.map((project) => (
              <article className={styles.projectCard} key={project.name}>
                <p className={styles.projectType}>{project.type}</p>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <a href={project.href} target="_blank" rel="noreferrer">프로젝트 근거 보기 <span aria-hidden="true">↗</span></a>
              </article>
            ))}
          </div>
        </section>
        <section className={styles.libraryBand}>
          <div className={`container ${styles.libraryInner}`}>
            <div>
              <p className={styles.eyebrow}>KNOWLEDGE LIBRARY</p>
              <h2>시험 요약을 넘어, 적용과 판단을 남깁니다.</h2>
              <p>Marketing Cloud Engagement부터 Platform, FSC, Agentforce, Tableau까지 주제별로 정리합니다.</p>
            </div>
            <Link className="button button--secondary button--lg" to="/docs/intro">문서 구조 보기</Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
