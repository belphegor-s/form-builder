export const example = {
  name: 'Team lunch sign-up',
  form_data: {
    title: 'Team lunch sign-up',
    description: 'Friday at 1 pm. Tell us what to order.',
    pages: [
      {
        name: 'page1',
        elements: [
          { type: 'text', name: 'name', title: 'Your name', isRequired: true },
          { type: 'radiogroup', name: 'meal', title: 'What would you like?', isRequired: true, choices: ['Vegetarian', 'Vegan', 'Chicken', 'Fish'] },
          { type: 'checkbox', name: 'allergies', title: 'Any allergies?', choices: ['Nuts', 'Dairy', 'Gluten'], showOtherItem: true, showNoneItem: true },
          { type: 'rating', name: 'last', title: 'How was the last lunch?' },
          { type: 'comment', name: 'notes', title: 'Anything else?' },
        ],
      },
    ],
  },
};
