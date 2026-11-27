import { useEffect } from 'preact/hooks'
import { Layout } from '../components/Layout.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

export function CtsPlayerPrivacy() {
  const { lang, t } = useLanguage()

  useEffect(() => {
    document.title = t.playerTitle
  }, [lang, t.playerTitle])

  return (
    <Layout>
      <section class="section">
        <div class="container privacy-section">
          <h1>{t.playerH1}</h1>
          <p><strong>{t.playerLastUpdated}</strong></p>
          <p>{t.playerIntro}</p>

          <h2>{t.player1Title}</h2>
          <p>{t.player1Intro}</p>
          <ul>
            <li><strong>{t.player1Files}</strong> {t.player1FilesDesc}</li>
            <li><strong>{t.player1Playback}</strong> {t.player1PlaybackDesc}</li>
            <li><strong>{t.player1Prefs}</strong> {t.player1PrefsDesc}</li>
          </ul>
          <p><strong>{t.player1Important}</strong> {t.player1ImportantDesc}</p>

          <h2>{t.player2Title}</h2>
          <ul>
            <li>{t.player2Item1}</li>
            <li>{t.player2Item2}</li>
            <li>{t.player2Item3}</li>
            <li>{t.player2Item4}</li>
          </ul>

          <h2>{t.player3Title}</h2>
          <p>{t.player3P1}</p>
          <p>{t.player3P2}</p>

          <h2>{t.player4Title}</h2>
          <p>{t.player4Intro}</p>
          <ul>
            <li><strong>{t.player4Media}</strong> {t.player4MediaDesc}</li>
            <li><strong>{t.player4Storage}</strong> {t.player4StorageDesc}</li>
            <li><strong>{t.player4Notif}</strong> {t.player4NotifDesc}</li>
          </ul>
          <p>{t.player4Note}</p>

          <h2>{t.player5Title}</h2>
          <p>{t.player5P}</p>

          <h2>{t.player6Title}</h2>
          <p>{t.player6P}</p>

          <h2>{t.player7Title}</h2>
          <ul>
            <li>{t.player7Item1}</li>
            <li>{t.player7Item2}</li>
            <li>{t.player7Item3}</li>
          </ul>

          <h2>{t.player8Title}</h2>
          <p>{t.player8P}</p>

          <h2>{t.player9Title}</h2>
          <p>{t.player9P}</p>

          <h2>{t.player10Title}</h2>
          <p>{t.player10P}</p>
          <p>
            <strong>{t.player10Email}</strong> <a href="mailto:ctsbytecompany@gmail.com">ctsbytecompany@gmail.com</a>
          </p>

          <hr style="margin: 40px 0; border: none; border-top: 1px solid var(--border);" />

          <p style="text-align: center; color: var(--muted); font-size: 14px;">
            {t.footerCopyright}
          </p>
        </div>
      </section>
    </Layout>
  )
}
