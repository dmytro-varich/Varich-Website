import { useState } from 'react';
import TabsNavigation from './components/TabsNavigation/TabsNavigation';
import ProfileHeader from './components/ProfileHeader/ProfileHeader';
import ArticlesBody from './components/ArticlesBody/ArticlesBody';
import ProjectsBody from './components/ProjectsBody/ProjectsBody';
import ConnectBody from './components/ConnectBody/ConnectBody';
import AboutBody from './components/AboutBody/AboutBody';
import { about, articles, connectInfo, profile, projects, tabs } from './data/siteData';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('about');

  return (
    <main>
      <ProfileHeader name={profile.name} profileImage={profile.profileImage} />

      <TabsNavigation
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      <section className="tab-content">
        {activeTab === 'about' && <AboutBody about={about} />}
        {activeTab === 'projects' && <ProjectsBody projects={projects} />}
        {activeTab === 'articles' && <ArticlesBody articles={articles} />}
        {activeTab === 'connect' && <ConnectBody connectInfo={connectInfo} />}
      </section>
    </main>
  );
}

export default App;
