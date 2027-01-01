// Forms and responses live in localStorage, keyed by form id.
const FORMS = 'survey_forms';
const RESULTS = 'survey_results';

const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || {};
  } catch {
    return {};
  }
};

const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

export const getForm = (id) => read(FORMS)[id];

export const getResponses = (id) => read(RESULTS)[id] || [];

export function listForms() {
  const results = read(RESULTS);
  return Object.entries(read(FORMS))
    .map(([id, form]) => ({ ...form, id, questions: getQuestions(form.form_data), responses: results[id]?.length || 0 }))
    .reverse()
    .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
}

export function saveForm(id, name, form_data) {
  write(FORMS, { ...read(FORMS), [id]: { id, name: name.trim() || 'Untitled form', form_data, updatedAt: Date.now() } });
}

export function deleteForm(id) {
  for (const key of [FORMS, RESULTS]) {
    const all = read(key);
    delete all[id];
    write(key, all);
  }
}

export function addResponse(id, data) {
  write(RESULTS, { ...read(RESULTS), [id]: [...getResponses(id), data] });
}

const NOT_QUESTIONS = ['panel', 'html', 'image'];

/** Every question in a SurveyJS definition, in order, including those inside panels. */
export function getQuestions(json) {
  const walk = (elements = []) => elements.flatMap((el) => (el.type === 'panel' ? walk(el.elements) : NOT_QUESTIONS.includes(el.type) ? [] : [el]));
  return [...(json?.pages || []).flatMap((page) => walk(page.elements)), ...walk(json?.elements)];
}

export const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
