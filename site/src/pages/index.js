import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './index.module.css';

export default function Home() {
  return (
    <Layout title="Salesforce CRM & Platform Library" description="Jaehyeok Heo의 Salesforce CRM & Platform 학습 라이브러리">
      <main>
        <a
          className={styles.salesforceLink}
          href="https://www.salesforce.com/trailblazer/jaehyeokheo"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Salesforce Trailblazer 프로필 열기"
        >
          <svg className={styles.salesforceIcon} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path fill="currentColor" d="M10.006 5.415a4.195 4.195 0 0 1 3.045-1.306c1.56 0 2.954.9 3.69 2.205.63-.3 1.35-.45 2.1-.45 2.85 0 5.159 2.34 5.159 5.22s-2.31 5.22-5.176 5.22c-.345 0-.69-.044-1.02-.104a3.75 3.75 0 0 1-3.3 1.95c-.6 0-1.155-.15-1.65-.375A4.314 4.314 0 0 1 8.88 20.4a4.302 4.302 0 0 1-4.05-2.82c-.27.062-.54.076-.825.076-2.204 0-4.005-1.8-4.005-4.05 0-1.5.811-2.805 2.01-3.51-.255-.57-.39-1.2-.39-1.846 0-2.58 2.1-4.65 4.65-4.65 1.53 0 2.85.705 3.72 1.8" />
          </svg>
          <span>Salesforce</span>
        </a>
        <header className={styles.hero}>
          <div className="container">
            <h1>고객과 업무의 흐름을 Salesforce로 연결합니다.</h1>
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
