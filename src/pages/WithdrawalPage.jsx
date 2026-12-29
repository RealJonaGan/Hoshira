/* © 2026 Hoshira. All rights reserved. See LICENSE. */
import { useState } from 'react';
import { withdrawal } from '../content.js';
import RichText from '../components/RichText.jsx';
import WithdrawalForm from '../sections/WithdrawalForm.jsx';
import { useLanguage } from '../i18n/LanguageContext.jsx';

/** The legally required "withdrawal button" page: a form, then the confirmation. */
export default function WithdrawalPage() {
  const { t } = useLanguage();
  // The confirmation text, once the form is sent.
  const [statement, setStatement] = useState(null);

  function handleSent(text) {
    setStatement(text);
    window.scrollTo(0, 0);
  }

  if (statement) return <Confirmation statement={statement} />;

  const { modelForm } = withdrawal;
  return (
    <main className="text-page container">
      <h1>{t(withdrawal.title)}</h1>
      <p><RichText text={withdrawal.intro} /></p>
      <div className="form-card">
        <WithdrawalForm onSent={handleSent} />
      </div>

      <section>
        <h2>{t(modelForm.title)}</h2>
        <p><RichText text={modelForm.text} /></p>
        <ul>
          {t(modelForm.lines).split('\n').map((line) => <li key={line}>{line}</li>)}
        </ul>
      </section>
    </main>
  );
}

function Confirmation({ statement }) {
  const { t } = useLanguage();
  const fileUrl = `data:text/plain;charset=utf-8,${encodeURIComponent(statement)}`;

  return (
    <main className="text-page container" role="status">
      <h1>{t(withdrawal.receivedTitle)}</h1>
      <p>{t(withdrawal.receivedText)}</p>
      <div className="form-card">
        <p className="statement">{statement}</p>
        <a className="button button-dark" href={fileUrl} download={t(withdrawal.fileName)}>
          {t(withdrawal.saveButton)}
        </a>
      </div>
    </main>
  );
}
