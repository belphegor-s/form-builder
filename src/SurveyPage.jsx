import { useEffect, useMemo, useState } from 'react';
import { toast } from 'react-hot-toast';
import { Link, useParams } from 'react-router-dom';
import { Model } from 'survey-core';
import 'survey-core/survey-core.css';
import { Survey } from 'survey-react-ui';
import { FormMissing, FormPage, Notice } from './Page';
import { addResponse, getForm, getQuestions } from './store';

const FillIn = ({ id, form }) => {
  const [round, setRound] = useState(0);
  const [done, setDone] = useState(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps -- a new round needs a fresh, empty form
  const survey = useMemo(() => new Model(form.form_data), [form, round]);

  useEffect(() => {
    const onComplete = (sender) => {
      try {
        addResponse(id, sender.data);
        setDone(true);
      } catch {
        toast.error('Couldn’t save your response. This browser’s storage is full.');
      }
    };
    survey.onComplete.add(onComplete);
    return () => survey.onComplete.remove(onComplete);
  }, [survey, id]);

  const again = () => {
    setDone(false);
    setRound(round + 1);
    window.scrollTo(0, 0);
  };

  return (
    <FormPage
      title={form.name}
      ownTitle={!!form.form_data.title && !done}
      detail={done ? 'Your response is saved.' : null}
      actions={
        done ? (
          <>
            <button type="button" onClick={again} className="btn btn-quiet">
              Fill in again
            </button>
            <Link to={`/analytics/${id}`} className="btn btn-main">
              See responses
            </Link>
          </>
        ) : (
          <Link to={`/forms/edit/${id}`} className="btn btn-quiet">
            Edit form
          </Link>
        )
      }
    >
      <div className="overflow-hidden rounded-lg">
        <Survey model={survey} />
      </div>
    </FormPage>
  );
};

const SurveyPage = () => {
  const { id } = useParams();
  const form = useMemo(() => getForm(id), [id]);

  if (!form) return <FormMissing />;
  if (!getQuestions(form.form_data).length) {
    return (
      <Notice
        title="No questions yet"
        action={
          <Link to={`/forms/edit/${id}`} className="btn btn-main">
            Add questions
          </Link>
        }
      >
        “{form.name}” needs at least one question before anyone can fill it in.
      </Notice>
    );
  }
  return <FillIn key={id} id={id} form={form} />;
};

export default SurveyPage;
