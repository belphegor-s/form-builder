import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';
import { FaPlus } from 'react-icons/fa6';
import { IoTrashOutline } from 'react-icons/io5';
import { toast } from 'react-hot-toast';
import Sheet from './Sheet';
import { useTitle } from './Page';
import { example } from './example';
import { deleteForm, getQuestions, listForms, plural, saveForm } from './store';

const edited = (time) => {
  if (!time) return null;
  const date = new Date(time);
  const today = date.toDateString() === new Date().toDateString();
  return `Edited ${today ? `today at ${date.toLocaleTimeString([], { timeStyle: 'short' })}` : date.toLocaleDateString([], { dateStyle: 'medium' })}`;
};

const FormCard = ({ form, onDelete }) => {
  const name = form.name || 'Untitled form';
  const to = `/forms/edit/${form.id}`;
  return (
    <li className="grid grid-cols-[5.5rem_1fr] gap-4 sm:flex sm:flex-col" style={{ viewTransitionName: `form-${form.id}` }}>
      <Link to={to} tabIndex={-1} aria-hidden="true" className="block">
        <Sheet id={form.id} questions={form.questions} />
      </Link>
      <div className="min-w-0">
        <h2 className="text-lg leading-snug font-bold wrap-anywhere">
          <Link to={to} className="hover:text-pen">
            {name}
          </Link>
        </h2>
        <p className="mt-1 text-sm text-muted">
          {plural(form.questions.length, 'question')}, {plural(form.responses, 'response')}
        </p>
        {form.updatedAt && <p className="text-sm text-muted">{edited(form.updatedAt)}</p>}
        <div className="mt-1 flex items-center gap-x-4">
          <Link to={`/forms/${form.id}`} className="text-action" aria-label={`Fill in ${name}`}>
            Fill in
          </Link>
          <Link to={`/analytics/${form.id}`} className="text-action" aria-label={`Responses to ${name}`}>
            Responses
          </Link>
          <button type="button" onClick={() => onDelete(form)} className="-mr-2 ml-auto grid size-11 place-items-center rounded-md text-muted hover:text-stop" aria-label={`Delete ${name}`}>
            <IoTrashOutline aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </li>
  );
};

const FormListPage = () => {
  const [forms, setForms] = useState(listForms);
  const [doomed, setDoomed] = useState(null);
  const dialog = useRef(null);
  const heading = useRef(null);
  const navigate = useNavigate();
  useTitle();

  const refresh = () => {
    const update = () => setForms(listForms());
    if (document.startViewTransition) document.startViewTransition(() => flushSync(update));
    else update();
  };

  const create = () => navigate(`/forms/create/${crypto.randomUUID()}`);

  const addExample = () => {
    saveForm(crypto.randomUUID(), example.name, example.form_data);
    refresh();
    toast.success('Example added');
  };

  const askDelete = (form) => {
    setDoomed(form);
    dialog.current.showModal();
  };

  const confirmDelete = () => {
    deleteForm(doomed.id);
    dialog.current.close();
    refresh();
    heading.current?.focus();
    toast.success('Form deleted');
  };

  const newForm = (
    <button type="button" onClick={create} className="btn btn-main">
      <FaPlus aria-hidden="true" />
      New form
    </button>
  );

  return (
    <div className="app flex min-h-dvh flex-col bg-desk">
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 pt-8 pb-12 sm:px-8 sm:pt-14">
        {forms.length > 0 ? (
          <>
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 sm:mb-10">
              <h1 ref={heading} tabIndex={-1} className="text-3xl font-bold tracking-tight sm:text-4xl">
                Your forms
              </h1>
              {newForm}
            </div>
            <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-[repeat(auto-fill,minmax(13.5rem,1fr))] sm:gap-y-12">
              {forms.map((form) => (
                <FormCard key={form.id} form={form} onDelete={askDelete} />
              ))}
            </ul>
          </>
        ) : (
          <div className="grid items-center gap-10 sm:min-h-[70dvh] sm:grid-cols-[1fr_minmax(12rem,20rem)] sm:gap-16">
            <div>
              <h1 ref={heading} tabIndex={-1} className="max-w-[12ch] text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-6xl">
                Make your first form
              </h1>
              <p className="mt-4 mb-7 max-w-[42ch] text-lg text-muted">Drag in the questions you need, fill it in, then see every response in one table.</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                {newForm}
                <button type="button" onClick={addExample} className="text-action">
                  Add an example
                </button>
              </div>
            </div>
            <div className="w-40 rotate-2 sm:w-full">
              <Sheet id="b" questions={getQuestions(example.form_data)} />
            </div>
          </div>
        )}
      </main>
      <footer className="mx-auto w-full max-w-6xl px-4 pb-6 text-sm text-muted sm:px-8">Forms and responses are saved in this browser only. Clearing its data removes them.</footer>

      <dialog ref={dialog} aria-labelledby="delete-title" className="m-auto w-[min(26rem,calc(100vw-2rem))] rounded-lg bg-white p-6 text-ink">
        <h2 id="delete-title" className="text-xl font-bold wrap-anywhere">
          Delete “{doomed?.name || 'Untitled form'}”?
        </h2>
        <p className="mt-2 text-muted">{doomed?.responses ? `Its ${plural(doomed.responses, 'response')} will be deleted too. ` : ''}This can’t be undone.</p>
        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <button type="button" onClick={() => dialog.current.close()} className="btn btn-quiet">
            Keep it
          </button>
          <button type="button" onClick={confirmDelete} className="btn btn-stop">
            Delete form
          </button>
        </div>
      </dialog>
    </div>
  );
};

export default FormListPage;
