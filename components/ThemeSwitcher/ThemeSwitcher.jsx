'use client';

import {useState, useEffect} from 'react';
import Image from 'next/image';
import { useTheme } from '@teispace/next-themes';
import styles from './ThemeSwitcher.module.css';

const themes = [
  {
    code: 'light',
    label: 'Light',
    icon: '/icons/light.svg'
  },
  {
    code: 'dark',
    label: 'Dark',
    icon: '/icons/dark.svg'
  },
  {
    code: 'system',
    label: 'System',
    icon: '/icons/system-dark-light.svg'
  }
];

export default function ThemeSwitcher() {
  const {theme, setTheme} = useTheme();

  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // evita hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const current = themes.find(t => t.code === theme);

  function changeTheme(code) {
    setTheme(code);
    setOpen(false);
  }

  return (
    <div className={styles.wrapper}>
      
      {/* botão atual */}
      <button
        className={styles.button}
        onClick={() => setOpen(!open)}
      >
        <Image
          src={current.icon}
          width={20}
          height={14}
          alt={current.label}
        />

        {/* <span>{current.label}</span> */}

        <span className={styles.arrow}>
          {open ? '▲' : '▼'}
        </span>
      </button>

      {/* dropdown */}
      {open && (
        <div className={styles.dropdown}>
          {themes.map((t) => (
            <button
              key={t.code}
              onClick={() => changeTheme(t.code)}
              className={`${styles.item} ${
                t.code === theme ? styles.active : ''
              }`}
            >
              <Image
                src={t.icon}
                width={20}
                height={14}
                alt={t.label}
              />

              {t.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}