import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './index.module.css';

export default function Home() {
  return (
    <Layout title="Salesforce CRM & Platform Library" description="Jaehyeok Heo의 Salesforce CRM & Platform 학습 라이브러리">
      <main>
        <header className={styles.hero}>
          <div className="container">
            <h1><span>Salesforce로 고객 문제를 풀고</span><span>자동화와 검증으로 완성합니다.</span></h1>
            <p className={styles.proofLine}>
              <span>5x Certified</span>
              <span aria-hidden="true">|</span>
              <span>Salesforce Developer Edition</span>
              <span aria-hidden="true">|</span>
              <a href="https://github.com/jhheo51-arch/aurora-owners-360/blob/main/README.md" target="_blank" rel="noopener noreferrer">Flow · Apex · LWC · Apex 테스트 82개 통과 ↗</a>
            </p>
            <div className={styles.actions}>
              <Link className="button button--primary button--lg" to="/docs/intro">Salesforce Library</Link>
              <Link className="button button--outline button--lg" to="/projects">프로젝트 보기</Link>
            </div>
          </div>
        </header>
      </main>
    </Layout>
  );
}
