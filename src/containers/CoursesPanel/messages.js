import { defineMessages } from '@edx/frontend-platform/i18n';

const messages = defineMessages({
  myCourses: {
    id: 'dashboard.mycourses',
    defaultMessage: 'My Courses',
    description: 'Course list heading',
  },
  searchLabel: {
    id: 'dashboard.courseSearch.label',
    defaultMessage: 'Search by course name or ID',
    description: 'Label and placeholder of the field that searches the enrolled courses',
  },
  noSearchResults: {
    id: 'dashboard.courseSearch.noResults',
    defaultMessage: 'No courses match your search.',
    description: 'Shown instead of the course list when no enrolled course matches the search',
  },
});

export default messages;
