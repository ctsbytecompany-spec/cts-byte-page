import { useEffect } from 'preact/hooks'
import { Layout } from '../components/Layout.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

export function SignalizePrivacy() {
  const { lang, t } = useLanguage()

  useEffect(() => {
    document.title = t.sigTitle
  }, [lang, t.sigTitle])

  return (
    <Layout>
      <section class="section">
        <div class="container privacy-section">
          <h1>{t.sigH1}</h1>
          <p><strong>{t.sigLastUpdated}</strong></p>
          <p>{t.sigIntro}</p>

          <h2 id="usuniecie-konta">{t.sigDeleteTitle}</h2>
          <p>{t.sigDeleteIntro}</p>
          <p>{t.sigDeleteInApp}</p>
          <p>
            {t.sigDeleteEmail}{' '}
            <a href="mailto:ctsbytecompany@gmail.com">ctsbytecompany@gmail.com</a>.{' '}
            {t.sigDeleteEmailRest}
          </p>
          <p>{t.sigDeleteAfter}</p>
          <p>{t.sigDeleteKept}</p>

          <h2>{t.sig1Title}</h2>
          <ul>
            <li><strong>{t.sig1Email}</strong> {t.sig1EmailDesc}</li>
            <li><strong>{t.sig1Status}</strong> {t.sig1StatusDesc}</li>
            <li><strong>{t.sig1Contacts}</strong> {t.sig1ContactsDesc}</li>
            <li><strong>{t.sig1Device}</strong> {t.sig1DeviceDesc}</li>
            <li><strong>{t.sig1Deletion}</strong> {t.sig1DeletionDesc}</li>
          </ul>
          <p>{t.sig1NotCollected}</p>
          <p>{t.sig1Local}</p>

          <h2>{t.sig2Title}</h2>
          <ul>
            <li>{t.sig2Item1}</li>
            <li>{t.sig2Item2}</li>
            <li>{t.sig2Item3}</li>
            <li>{t.sig2Item4}</li>
          </ul>
          <p>{t.sig2NoSale}</p>
          <p>{t.sig2Visible}</p>

          <h2>{t.sig3Title}</h2>
          <p>{t.sig3P1}</p>
          <p>{t.sig3P2}</p>
          <p>{t.sig3P3}</p>

          <h2>{t.sig4Title}</h2>
          <p>{t.sig4P}</p>

          <h2>{t.sig5Title}</h2>
          <p>{t.sig5P1}</p>
          <p>{t.sig5P2}</p>
          <p>{t.sig5P3}</p>

          <h2>{t.sig6Title}</h2>
          <p>{t.sig6P}</p>

          <h2>{t.sig7Title}</h2>
          <p>{t.sig7P}</p>

          <h2>{t.sig8Title}</h2>
          <p>{t.sig8P}</p>

          <h2>{t.sig9Title}</h2>
          <p>{t.sig9P}</p>
          <p>
            <strong>{t.sig9Email}</strong> <a href="mailto:ctsbytecompany@gmail.com">ctsbytecompany@gmail.com</a>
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
