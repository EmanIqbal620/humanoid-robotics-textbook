import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className={clsx('hero__title', styles.roboticsTitle)}>
          {siteConfig.title}
        </Heading>
        <p className={clsx('hero__subtitle', styles.roboticsSubtitle)}>{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--primary button--lg button--robotics"
            to="/docs/book-intro">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
              <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"></path>
            </svg>
            Read the Textbook
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Welcome to ${siteConfig.title}`}
      description="Physical AI & Humanoid Robotics Textbook - Learn advanced robotics with ROS 2, Gazebo, Unity, and NVIDIA Isaac">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <section className={styles.featuredSection}>
          <div className="container">
            <Heading as="h2" className={styles.sectionTitle}>Advanced Robotics Curriculum</Heading>
            <div className="row">
              <div className="col col--4">
                <div className="text--center padding-horiz--md">
                  <h3>ROS 2 Integration</h3>
                  <p>Learn to build sophisticated humanoid robots using the Robot Operating System 2 framework with practical examples.</p>
                </div>
              </div>
              <div className="col col--4">
                <div className="text--center padding-horiz--md">
                  <h3>Simulation Environments</h3>
                  <p>Master Gazebo, Unity, and NVIDIA Isaac simulation platforms for testing and validating your robotics algorithms.</p>
                </div>
              </div>
              <div className="col col--4">
                <div className="text--center padding-horiz--md">
                  <h3>AI Brain Development</h3>
                  <p>Develop intelligent control systems using machine learning and deep reinforcement learning techniques.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
