'use client';
import Button from "@/components/Common/Button/Button";

import styles from './Navbar.module.css';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FiMenu, FiX, FiChevronDown, FiChevronUp, FiChevronRight } from 'react-icons/fi';

const serviceGroups = [
  {
    title: 'Testing Services',
    links: [
      { href: '/functional-testing-services', label: 'Functional Testing' },
      { href: '/regression-testing-services', label: 'Regression Testing' },
      { href: '/integration-testing-services', label: 'Integration Testing' },
      { href: '/cross-browser-testing-services', label: 'Cross-Browser Testing' },
      { href: '/cross-platform-testing-services', label: 'Cross-Platform Testing' },
      { href: '/performance-testing', label: 'Performance Testing' },
    ],
  },
  {
    title: 'AI Services',
    links: [
      { href: '/agentic-ai-testing-services', label: 'Agentic AI Testing' },
      { href: '/ai-strategy-and-consulting-testing-services', label: 'AI Strategy Testing' },
      { href: '/ai-integration-testing-services', label: 'AI Integration Testing' },
      { href: '/test-automation-testing-services', label: 'AI Test Automation' },
    ],
  },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showIndustries, setShowIndustries] = useState(false);
  const [showServices, setShowServices] = useState(false);
  const [showHowWeWork, setShowHowWeWork] = useState(false);
  const [activeServiceGroup, setActiveServiceGroup] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const industriesRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const howWeWorkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const clickedOutsideIndustries = !industriesRef.current?.contains(event.target as Node);
      const clickedOutsideServices = !servicesRef.current?.contains(event.target as Node);
      const clickedOutsideHowWeWork = !howWeWorkRef.current?.contains(event.target as Node);

      if (clickedOutsideIndustries && clickedOutsideServices && clickedOutsideHowWeWork) {
        setShowIndustries(false);
        setShowServices(false);
        setShowHowWeWork(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 950) {
        setIsOpen(false);
        setShowIndustries(false);
        setShowServices(false);
        setShowHowWeWork(false);
        document.body.classList.remove('menu-open');
      }
    };

    if (isOpen) {
      document.body.classList.add('menu-open');
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.body.classList.remove('menu-open');
    }

    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', handleResize);
      document.body.classList.remove('menu-open');
    };
  }, [isOpen]);

  const toggleMenu = () => {
    const newIsOpen = !isOpen;
    setIsOpen(newIsOpen);
    if (!newIsOpen) {
      setShowIndustries(false);
      setShowServices(false);
      setShowHowWeWork(false);
    }
  };

  const toggleDropdown = (e: React.MouseEvent, dropdown: 'industries' | 'services' | 'howWeWork') => {
    if (isMobile) {
      e.preventDefault();
      setShowIndustries(dropdown === 'industries' ? !showIndustries : false);
      setShowServices(dropdown === 'services' ? !showServices : false);
      setShowHowWeWork(dropdown === 'howWeWork' ? !showHowWeWork : false);
    }
  };

  useEffect(() => {
    if (!showServices) setActiveServiceGroup(null);
  }, [showServices]);

  const closeMenu = () => {
    setIsOpen(false);
    setShowIndustries(false);
    setShowServices(false);
    setShowHowWeWork(false);
  };

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.container}>
          <div className={styles.logoWrapper}>
            <Link href="/" className={styles.logo}>
              <Image
                src="/QAoncloud_logo.png"
                alt="QAonCloud"
                width={150}
                height={40}
                priority
              />
            </Link>
          </div>

          <div className={`${styles.navLinks} ${isOpen ? styles.mobileMenuOpen : ''}`}>
          <div className={styles.navLeft}>
              <div
                className={styles.industriesDropdown}
                ref={servicesRef}
                onMouseEnter={() => !isMobile && setShowServices(true)}
                onMouseLeave={() => !isMobile && setShowServices(false)}
              >
                <button
                  className={styles.industriesButton}
                  onClick={(event) => toggleDropdown(event, 'services')}
                  aria-expanded={showServices}
                >
                  SERVICES
                  <span className={styles.chevron}>
                    {showServices ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
                  </span>
                </button>

                <div className={`${styles.industriesMenu} ${styles.servicesMenu} ${showServices ? styles.show : ''}`}>
                  {serviceGroups.map((group) => {
                    const isActive = activeServiceGroup === group.title;
                    return (
                      <div
                        key={group.title}
                        className={styles.menuGroup}
                        onMouseEnter={() => !isMobile && setActiveServiceGroup(group.title)}
                        onMouseLeave={() => !isMobile && setActiveServiceGroup(null)}
                      >
                        <button
                          type="button"
                          className={`${styles.industryLink} ${styles.menuGroupButton}`}
                          aria-expanded={isActive}
                          onClick={() => setActiveServiceGroup(isActive ? null : group.title)}
                        >
                          {group.title}
                          <FiChevronRight size={14} className={styles.menuGroupChevron} aria-hidden="true" />
                        </button>
                        <div className={`${styles.subMenu} ${isActive ? styles.show : ''}`}>
                          {group.links.map((link) => (
                            <Link key={link.href} href={link.href} className={styles.industryLink} onClick={closeMenu}>
                              {link.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className={styles.navLeft}>
              <div
                className={styles.industriesDropdown}
                ref={industriesRef}
                onMouseEnter={() => !isMobile && setShowIndustries(true)}
                onMouseLeave={() => !isMobile && setShowIndustries(false)}
              >
                <button
                  className={styles.industriesButton}
                  onClick={(event) => toggleDropdown(event, 'industries')}
                  aria-expanded={showIndustries}
                >
                  INDUSTRIES
                  <span className={styles.chevron}>
                    {showIndustries ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
                  </span>
                </button>

                <div className={`${styles.industriesMenu} ${showIndustries ? styles.show : ''}`}>
                  <Link href="/fintech-software-testing" className={styles.industryLink} onClick={closeMenu}>
                    FinTech
                  </Link>
                  <Link href="/healthtech-software-testing" className={styles.industryLink} onClick={closeMenu}>
                    HealthTech
                  </Link>
                  <Link href="/saas-software-testing" className={styles.industryLink} onClick={closeMenu}>
                    SaaS
                  </Link>
                  
                </div>
              </div>
              <div
                className={styles.industriesDropdown}
                ref={howWeWorkRef}
                onMouseEnter={() => !isMobile && setShowHowWeWork(true)}
                onMouseLeave={() => !isMobile && setShowHowWeWork(false)}
              >
                <button
                  className={styles.industriesButton}
                  onClick={(event) => toggleDropdown(event, 'howWeWork')}
                  aria-expanded={showHowWeWork}
                >
                  HOW WE WORK
                  <span className={styles.chevron}>
                    {showHowWeWork ? <FiChevronUp size={16} /> : <FiChevronDown size={16} />}
                  </span>
                </button>

                <div className={`${styles.industriesMenu} ${showHowWeWork ? styles.show : ''}`}>
                  <Link href="/How-we-work" className={styles.industryLink} onClick={closeMenu}>
                    How We Work
                  </Link>
                  <Link href="/Engagement_Models" className={styles.industryLink} onClick={closeMenu}>
                    Engagement Models
                  </Link>
                  <Link href="/About-us" className={styles.industryLink} onClick={closeMenu}>
                    About QAonCloud
                  </Link>
                </div>
              </div>
              <Link href="/Clients" className={styles.navLink} onClick={closeMenu}>
                CLIENTS
              </Link>
              <Link href="/blog-landing-page" className={styles.navLink} onClick={closeMenu}>
                BLOG
              </Link>
              {/* <Link href="/About-us" className={styles.navLink} onClick={() => setIsOpen(false)}>
                ABOUT
              </Link> */}
              
              {/* <Link href="/resources" className={styles.navLink} onClick={() => setIsOpen(false)}>
              RESOURCES
            </Link> */}

            </div>






            <div className={styles.navRight}>
              <div className={styles.continue_btn}>
                <Button href="/Contact-us" variant="heroPrimary" size="cta">
                            Talk To An Expert
                          </Button>
              </div>
            </div>
          </div>

          <div className={styles.menuButtonWrapper}>
            <button
              className={styles.menuButton}
              onClick={toggleMenu}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className={styles.overlay}
          onClick={closeMenu}
        />
      )}
    </>
  );
};

export default Navbar;
