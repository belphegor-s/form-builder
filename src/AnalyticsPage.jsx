import { useEffect, useMemo, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Tabulator } from 'survey-analytics/survey.analytics.tabulator';
import { Model } from 'survey-core';
import 'survey-analytics/survey.analytics.css';
import 'tabulator-tables/dist/css/tabulator.css';
import 'survey-analytics/survey.analytics.tabulator.css';
import jsPDF from 'jspdf';
import { applyPlugin } from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { FormMissing, FormPage, Notice } from './Page';
import { getForm, getResponses, plural } from './store';

applyPlugin(jsPDF);

const ResponseTable = ({ form, responses }) => {
  const container = useRef(null);

  useEffect(() => {
    const element = container.current;
    const table = new Tabulator(new Model(form.form_data), responses, { jspdf: jsPDF, xlsx: XLSX });
    table.render(element);
    return () => {
      element.innerHTML = '';
    };
  }, [form, responses]);

  return <div ref={container} className="overflow-x-auto rounded-lg bg-white p-4" />;
};

const AnalyticsPage = () => {
  const { id } = useParams();
  const form = useMemo(() => getForm(id), [id]);
  const responses = useMemo(() => getResponses(id), [id]);

  if (!form) return <FormMissing />;

  const fillIn = (
    <Link to={`/forms/${id}`} className="btn btn-main">
      Fill in
    </Link>
  );

  if (!responses.length) {
    return (
      <Notice title="No responses yet" action={fillIn}>
        Fill in “{form.name}” and the answers will show up here.
      </Notice>
    );
  }

  return (
    <FormPage
      title={form.name}
      detail={plural(responses.length, 'response')}
      actions={
        <>
          <Link to={`/forms/edit/${id}`} className="btn btn-quiet">
            Edit form
          </Link>
          {fillIn}
        </>
      }
    >
      <ResponseTable form={form} responses={responses} />
    </FormPage>
  );
};

export default AnalyticsPage;
