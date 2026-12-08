import { useState, useCallback, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Certifications from './components/Certifications';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import CustomCursor from './components/CustomCursor';
import TechBackground from './components/TechBackground';
import SectionDetailPage from './components/SectionDetailPage';
import OwnerUnlockModal from './components/owner/OwnerUnlockModal';
import OwnerToolbar from './components/owner/OwnerToolbar';
import ProfileAboutModal from './components/owner/ProfileAboutModal';
import AboutEditorModal from './components/owner/AboutEditorModal';
import ResumeEditorModal from './components/owner/ResumeEditorModal';
import LayoutAlignmentModal from './components/owner/LayoutAlignmentModal';
import MessagesInboxModal from './components/owner/MessagesInboxModal';
import CloudSyncHelpModal from './components/owner/CloudSyncHelpModal';
import { useTheme } from './hooks/useTheme';
import { useScrollReveal } from './hooks/useScrollReveal';
import { usePortfolioData } from './hooks/usePortfolioData';
import {
  downloadJsonBackup,
  downloadTextFile,
  generatePortfolioDataSource,
} from './utils/fileHelpers';
import { isOwnerUnlockedInSession, setOwnerSessionUnlocked } from './utils/ownerAuth';

const VALID_PAGES = new Set([
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'certifications',
]);

function parsePageFromHash() {
  const hash = window.location.hash || '';
  if (hash.startsWith('#/page/')) {
    const page = hash.replace('#/page/', '').trim();
    if (VALID_PAGES.has(page)) return page;
  }
  return null;
}

export default function App() {
  const { theme, setTheme, themes } = useTheme();

  const [toast, setToast] = useState('');
  const [isOwner, setIsOwner] = useState(() => isOwnerUnlockedInSession());
  const [activePage, setActivePage] = useState(() => parsePageFromHash());
  const [unlockModalOpen, setUnlockModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);
  const [alignmentModalOpen, setAlignmentModalOpen] = useState(false);
  const [inboxModalOpen, setInboxModalOpen] = useState(false);
  const [cloudHelpOpen, setCloudHelpOpen] = useState(false);
  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem('kunika_portfolio_messages_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('kunika_portfolio_messages_v1', JSON.stringify(messages));
    } catch {
      // Ignore storage errors
    }
  }, [messages]);

  const showToast = useCallback((message) => {
    setToast(message);
    window.clearTimeout(window.__kunikaToastTimer);
    window.__kunikaToastTimer = window.setTimeout(() => {
      setToast('');
    }, 3400);
  }, []);

  const {
    data,
    syncStatus,
    cloudConfigured,
    updateSection,
    replaceAllData,
    resetAllData,
  } = usePortfolioData({ isOwner, onNotify: showToast });

  useScrollReveal([theme, isOwner, activePage]);

  const navigateToPage = useCallback((page) => {
    setActivePage(page);
    window.location.hash = `#/page/${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const navigateBackHome = useCallback((scrollToId = null) => {
    setActivePage(null);
    if (scrollToId) {
      window.location.hash = `#${scrollToId}`;
      window.setTimeout(() => {
        const el = document.getElementById(scrollToId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const nextPage = parsePageFromHash();
      setActivePage(nextPage);
      if (nextPage) {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }
      if (
        window.location.hash === '#admin' ||
        new URLSearchParams(window.location.search).get('admin') === '1'
      ) {
        if (!isOwner) setUnlockModalOpen(true);
      }
    };

    const onKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        if (isOwner) {
          setIsOwner(false);
          setOwnerSessionUnlocked(false);
          showToast('Owner Mode locked. Showing public read-only view.');
        } else {
          setUnlockModalOpen(true);
        }
      }
    };

    onHashChange();
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOwner, showToast]);

  const handleUnlockSuccess = (passcode) => {
    setIsOwner(true);
    setOwnerSessionUnlocked(true, passcode);
    showToast('Owner Mode unlocked. You can now edit any section.');
  };

  const handleLockOwner = () => {
    setIsOwner(false);
    setOwnerSessionUnlocked(false);
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    showToast('Owner Mode locked. Public read-only view active.');
  };

  const handleExportSource = () => {
    const source = generatePortfolioDataSource(data);
    downloadTextFile('portfolioData.js', source, 'application/javascript');
    showToast('Downloaded portfolioData.js — replace src/data/portfolioData.js to publish!');
  };

  const handleExportJson = () => {
    downloadJsonBackup('kunika-portfolio-backup.json', data);
    showToast('Downloaded full portfolio JSON backup.');
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || typeof parsed !== 'object') throw new Error('Invalid JSON');
        replaceAllData(parsed);
        showToast('Portfolio restored from JSON backup.');
      } catch {
        showToast('Invalid backup file. Please select a valid portfolio JSON export.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetAll = () => {
    resetAllData();
    showToast('Reset all sections to default source data.');
  };

  const layout = data.layout || {
    heroAlign: 'split',
    sectionHeaderAlign: 'left',
    experienceAlign: 'alternating',
    projectsAlign: 'left',
  };

  return (
    <div
      className="app-shell"
      data-hero-align={layout.heroAlign}
      data-header-align={layout.sectionHeaderAlign}
      data-cards-align={layout.projectsAlign}
    >
      <TechBackground />
      <CustomCursor />

      {isOwner && (
        <OwnerToolbar
          unreadCount={messages.length}
          syncStatus={syncStatus}
          cloudConfigured={cloudConfigured}
          onOpenCloudHelp={() => setCloudHelpOpen(true)}
          onOpenInbox={() => setInboxModalOpen(true)}
          onEditProfileAbout={() => setProfileModalOpen(true)}
          onEditAlignment={() => setAlignmentModalOpen(true)}
          onExportSource={handleExportSource}
          onExportJson={handleExportJson}
          onImportJson={handleImportJson}
          onResetAll={handleResetAll}
          onLock={handleLockOwner}
        />
      )}

      <Navbar
        profile={data.profile}
        theme={theme}
        themes={themes}
        onSelectTheme={(id) => {
          setTheme(id);
          const picked = themes.find((t) => t.id === id);
          if (picked) showToast(`Theme switched to ${picked.name}`);
        }}
        isOwner={isOwner}
        activePage={activePage}
        onNavigateSection={(id) => navigateBackHome(id)}
        onOpenOwnerLogin={() => setUnlockModalOpen(true)}
        onLockOwner={handleLockOwner}
      />

      <main>
        {activePage ? (
          <SectionDetailPage
            page={activePage}
            data={data}
            isOwner={isOwner}
            onBack={() => navigateBackHome(activePage)}
            onNavigatePage={navigateToPage}
            onEditAbout={() => setAboutModalOpen(true)}
            onChangeSkills={(val) => updateSection('skills', val)}
            onChangeProjects={(val) => updateSection('projects', val)}
            onChangeExperience={(val) => updateSection('experience', val)}
            onChangeEducation={(val) => updateSection('education', val)}
            onChangeCertifications={(val) => updateSection('certifications', val)}
            showToast={showToast}
          />
        ) : (
          <>
            <Hero
              profile={data.profile}
              isOwner={isOwner}
              onEditProfile={() => setProfileModalOpen(true)}
            />
            <About
              about={data.about}
              isOwner={isOwner}
              onEditAbout={() => setAboutModalOpen(true)}
              onSeeMore={navigateToPage}
            />
            <Skills
              skills={data.skills}
              isOwner={isOwner}
              onChangeSkills={(val) => updateSection('skills', val)}
              onSeeMore={navigateToPage}
              showToast={showToast}
            />
            <Projects
              projects={data.projects}
              isOwner={isOwner}
              onChangeProjects={(val) => updateSection('projects', val)}
              onSeeMore={navigateToPage}
              showToast={showToast}
            />
            <Experience
              experience={data.experience}
              experienceAlign={layout.experienceAlign}
              isOwner={isOwner}
              onChangeExperience={(val) => updateSection('experience', val)}
              onSeeMore={navigateToPage}
              showToast={showToast}
            />
            <Education
              education={data.education}
              isOwner={isOwner}
              onChangeEducation={(val) => updateSection('education', val)}
              onSeeMore={navigateToPage}
              showToast={showToast}
            />
            <Certifications
              certifications={data.certifications}
              isOwner={isOwner}
              onChangeCertifications={(val) => updateSection('certifications', val)}
              onSeeMore={navigateToPage}
              showToast={showToast}
            />
            <ResumeSection
              profile={data.profile}
              isOwner={isOwner}
              onEditResume={() => setResumeModalOpen(true)}
            />
            <Contact
              profile={data.profile}
              isOwner={isOwner}
              onEditContact={() => setProfileModalOpen(true)}
              onOpenInbox={() => setInboxModalOpen(true)}
              onRecordMessage={(msg) => setMessages((prev) => [msg, ...prev])}
              showToast={showToast}
            />
          </>
        )}
      </main>

      <Footer
        profile={data.profile}
        onNavigatePage={navigateToPage}
      />
      <BackToTop />

      <OwnerUnlockModal
        isOpen={unlockModalOpen}
        onClose={() => setUnlockModalOpen(false)}
        onSuccess={handleUnlockSuccess}
      />

      {isOwner && (
        <>
          <ProfileAboutModal
            isOpen={profileModalOpen}
            profile={data.profile}
            about={data.about}
            onClose={() => setProfileModalOpen(false)}
            onSave={(nextProfile, nextAbout) => {
              updateSection('profile', nextProfile);
              updateSection('about', nextAbout);
              showToast('Updated Home & Contact details.');
            }}
          />
          <AboutEditorModal
            isOpen={aboutModalOpen}
            about={data.about}
            onClose={() => setAboutModalOpen(false)}
            onSave={(nextAbout) => {
              updateSection('about', nextAbout);
              showToast('Updated About Me section.');
            }}
          />
          <ResumeEditorModal
            isOpen={resumeModalOpen}
            profile={data.profile}
            onClose={() => setResumeModalOpen(false)}
            onSave={(nextProfile) => {
              updateSection('profile', nextProfile);
              showToast('Updated downloadable Resume PDF.');
            }}
          />
          <LayoutAlignmentModal
            isOpen={alignmentModalOpen}
            layout={layout}
            onClose={() => setAlignmentModalOpen(false)}
            onSave={(nextLayout) => {
              updateSection('layout', nextLayout);
              showToast('Updated portfolio layout & alignment.');
            }}
          />
          <MessagesInboxModal
            isOpen={inboxModalOpen}
            messages={messages}
            web3formsKey={data.profile.web3formsKey}
            onSaveWeb3Key={(nextKey) => {
              updateSection('profile', (prev) => ({ ...prev, web3formsKey: nextKey }));
              showToast('Saved Web3Forms key — contact form will email your Gmail directly!');
            }}
            onDeleteMessage={(id) => {
              setMessages((prev) => prev.filter((m) => m.id !== id));
            }}
            onClearAll={() => {
              setMessages([]);
              showToast('Cleared saved messages.');
            }}
            onClose={() => setInboxModalOpen(false)}
          />
          <CloudSyncHelpModal
            isOpen={cloudHelpOpen}
            cloudConfigured={cloudConfigured}
            onClose={() => setCloudHelpOpen(false)}
            onExportSource={handleExportSource}
          />
        </>
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
