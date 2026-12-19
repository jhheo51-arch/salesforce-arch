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
