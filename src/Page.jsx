import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { IoArrowBack } from 'react-icons/io5';

export const useTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | Form builder` : 'Form builder';
  }, [title]);
};

export const BackLink = ({ compact }) => (
  <Link to="/" className="inline-flex min-h-11 items-center gap-2 font-semibold hover:text-pen">
    <IoArrowBack aria-hidden="true" className="size-5" />
    <span className={compact ? 'sr-only sm:not-sr-only' : ''}>All forms</span>
  </Link>
);

/** A page about one form: back link, name, a line of detail and what you can do next. `ownTitle` is for content that already shows one. */
export const FormPage = ({ title, ownTitle, detail, actions, children }) => {
  useTitle(title);
  return (
    <div className="app min-h-dvh bg-desk">
      <header className="mx-auto max-w-6xl px-4 pt-3 sm:px-8">
        {!ownTitle && <BackLink />}
        <div className={`flex flex-wrap justify-between gap-x-6 gap-y-4 ${ownTitle ? 'items-center pb-4' : 'mt-2 items-end pb-6'}`}>
          {ownTitle && <BackLink />}
          <div className={ownTitle ? 'contents' : 'min-w-0'}>
            <h1 className={ownTitle ? 'sr-only' : 'text-2xl font-bold tracking-tight text-balance wrap-anywhere sm:text-3xl'}>{title}</h1>
            <p role="status" className={detail ? 'mt-1 text-muted' : 'sr-only'}>
              {detail}
            </p>
          </div>
          {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 pb-12 sm:px-8">{children}</main>
    </div>
  );
};

/** For when there is nothing to show: says why, and what to do about it. */
export const Notice = ({ title, children, action }) => {
  useTitle(title);
  return (
    <div className="app min-h-dvh bg-desk px-4 pt-3 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header>
          <BackLink />
        </header>
        <main className="mt-16 max-w-md">
          <h1 className="text-3xl font-bold tracking-tight text-balance">{title}</h1>
          <p className="mt-3 mb-6 text-lg text-muted">{children}</p>
          {action}
        </main>
      </div>
    </div>
  );
};

export const FormMissing = () => (
  <Notice
    title="This form isn’t here"
    action={
      <Link to="/" className="btn btn-main">
        See all forms
      </Link>
    }
  >
    Forms are saved in the browser they were made in. This one was deleted, or made somewhere else.
  </Notice>
);
