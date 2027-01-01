import { useCallback, useEffect, useRef, useState } from 'react';
import { SurveyCreatorComponent, SurveyCreator } from 'survey-creator-react';
import 'survey-core/survey-core.css';
import 'survey-creator-core/survey-creator-core.css';
import { Link, useParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { BackLink, useTitle } from './Page';
import { getForm, saveForm } from './store';

const defaultCreatorOptions = {
  autoSaveEnabled: true,
  collapseOnDrag: true,
  showJSONEditorTab: false,
};

const snapshot = (name, json) => JSON.stringify([name, json]);

const SurveyCreatorPage = () => {
  const { id } = useParams();
  const [creator, setCreator] = useState(null);
  const [formName, setFormName] = useState(() => getForm(id)?.name || 'Untitled form');
  const [isSaved, setIsSaved] = useState(() => !!getForm(id));
  const [failed, setFailed] = useState(false);
  const name = useRef(formName);
  const last = useRef('');
  useTitle(formName);

  // Saves only when something changed, so opening a new form and leaving doesn't create an empty one.
  const save = useCallback(
    (source) => {
      const json = source.JSON;
      const next = snapshot(name.current, json);
      if (next === last.current) return;
      try {
        saveForm(id, name.current, json);
        last.current = next;
        setIsSaved(true);
        setFailed(false);
      } catch {
        setFailed(true);
        toast.error('Couldn’t save. This browser’s storage is full.', { id: 'storage' });
      }
    },
    [id]
  );

  useEffect(() => {
    const newCreator = new SurveyCreator(defaultCreatorOptions);
    const form = getForm(id);
    if (form) newCreator.JSON = form.form_data;
    last.current = snapshot(name.current, newCreator.JSON);
    setCreator(newCreator);

    const saveNow = () => save(newCreator);
    const interval = setInterval(saveNow, 1000);
    window.addEventListener('pagehide', saveNow);

    return () => {
      clearInterval(interval);
      window.removeEventListener('pagehide', saveNow);
      saveNow();
      newCreator.dispose();
    };
  }, [id, save]);

  const rename = (value) => {
    name.current = value;
    setFormName(value);
  };

  return (
    <div className="flex h-dvh w-full flex-col">
      <header className="app flex flex-wrap items-center gap-x-3 gap-y-1 border-b border-rule bg-desk px-3 py-2 sm:px-4">
        <BackLink compact />
        <input
          type="text"
          value={formName}
          onChange={(e) => rename(e.target.value)}
          onBlur={() => !formName.trim() && rename('Untitled form')}
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
          aria-label="Form name"
          autoComplete="off"
          className="h-11 min-w-0 flex-1 rounded-md border border-transparent px-3 text-lg font-bold text-ellipsis hover:border-rule focus:border-pen focus:bg-white sm:max-w-md"
        />
        <p role="status" className={`text-sm sm:ml-auto ${failed ? 'font-semibold text-stop' : 'text-muted'}`}>
          {failed ? 'Not saved' : isSaved ? 'Saved' : ''}
        </p>
        {isSaved ? (
          <Link to={`/forms/${id}`} className="btn btn-main">
            Fill in
          </Link>
        ) : (
          <button type="button" disabled className="btn border" title="Add a question first">
            Fill in
          </button>
        )}
      </header>
      <main className="min-h-0 flex-1">{creator && <SurveyCreatorComponent creator={creator} style={{ height: '100%', width: '100%' }} />}</main>
    </div>
  );
};

export default SurveyCreatorPage;
