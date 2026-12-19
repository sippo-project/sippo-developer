import styles from './HomePage.module.css';

const capabilities = [
  {
    number: '01',
    title: 'Pengajuan',
    description: 'Ruang untuk alur pengajuan yang akan ditentukan bersama tim.',
  },
  {
    number: '02',
    title: 'Organisasi',
    description: 'Fondasi untuk mengelola struktur dan akses organisasi.',
  },
  {
    number: '03',
    title: 'Operasional',
    description: 'Satu tempat untuk menyederhanakan proses kerja SIPPO.',
  },
];

export default function Home() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <a className={styles.wordmark} href='#top' aria-label='SIPPO beranda'>
          <span className={styles.mark}>S</span> sippo
        </a>
        <span className={styles.headerNote}>Sistem informasi operasional</span>
        <a
          className={styles.headerLink}
          href='https://github.com/sippo-project/sippo-system-analyst'
          target='_blank'
          rel='noreferrer'
        >
          Tentang proyek <span aria-hidden='true'>↗</span>
        </a>
      </header>

      <section className={styles.hero} id='top'>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>
            <span className={styles.liveDot} /> Ruang kerja yang terus
            berkembang
          </p>
          <h1>
            Kerja lebih tertata.
            <br />
            <em>Kolaborasi lebih terasa.</em>
          </h1>
          <p className={styles.intro}>
            SIPPO sedang dibangun sebagai sistem informasi untuk mendukung
            pengajuan dan pengelolaan operasional dalam satu alur yang jelas.
          </p>
          <a className={styles.cta} href='#arah'>
            Kenali arah SIPPO <span aria-hidden='true'>↓</span>
          </a>
          <div className={styles.heroFoot}>
            <span>Dirancang bersama tim</span>
            <span>Untuk proses yang lebih baik</span>
          </div>
        </div>
        <div
          className={styles.visual}
          aria-label='Ilustrasi alur kerja SIPPO'
          role='img'
        >
          <div className={styles.visualTop}>
            <span>ALUR KERJA</span>
            <span className={styles.visualState}>● TERHUBUNG</span>
          </div>
          <div className={styles.flow}>
            <div className={styles.flowNode}>
              <span className={styles.nodeIcon}>↗</span>
              <div>
                <small>LANGKAH PERTAMA</small>
                <strong>Ajukan kebutuhan</strong>
                <p>Mulai dari satu permintaan</p>
              </div>
              <span className={styles.nodeCheck}>✓</span>
            </div>
            <div className={styles.connector}>
              <i />
            </div>
            <div className={`${styles.flowNode} ${styles.flowNodeActive}`}>
              <span className={styles.nodeIcon}>⌁</span>
              <div>
                <small>DALAM PROSES</small>
                <strong>Koordinasi bersama</strong>
                <p>Informasi tetap terhubung</p>
              </div>
              <span className={styles.nodePulse} />
            </div>
            <div className={styles.connector}>
              <i />
            </div>
            <div className={styles.flowNode}>
              <span className={styles.nodeIcon}>✓</span>
              <div>
                <small>HASIL AKHIR</small>
                <strong>Tindak lanjut jelas</strong>
                <p>Siap untuk langkah berikutnya</p>
              </div>
              <span className={styles.nodeArrow}>↗</span>
            </div>
          </div>
          <div className={styles.visualBottom}>
            <span>GAMBARAN KONSEP</span>
            <span>
              ALUR YANG LEBIH JELAS <b>✳</b>
            </span>
          </div>
          <span className={styles.visualOrb} aria-hidden='true' />
        </div>
      </section>

      <section className={styles.direction} id='arah'>
        <div className={styles.sectionHeading}>
          <p className={styles.kicker}>Dibangun untuk bekerja lebih baik</p>
          <h2>
            Satu tujuan.
            <br />
            <em>Proses yang lebih sederhana.</em>
          </h2>
        </div>
        <p className={styles.sectionIntro}>
          Fondasi SIPPO dimulai dari kebutuhan nyata tim. Setiap kapabilitas
          akan berkembang mengikuti kebutuhan dan keputusan produk.
        </p>
        <div className={styles.capabilities}>
          {capabilities.map((item) => (
            <article className={styles.capability} key={item.number}>
              <span className={styles.capNumber}>{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <span className={styles.capArrow} aria-hidden='true'>
                ↗
              </span>
            </article>
          ))}
        </div>
      </section>

      <footer className={styles.footer}>
        <a className={styles.wordmark} href='#top'>
          <span className={styles.mark}>S</span> sippo
        </a>
        <span>Dibuat bersama, untuk cara kerja yang lebih baik.</span>
        <span>© SIPPO Project</span>
      </footer>
    </main>
  );
}
