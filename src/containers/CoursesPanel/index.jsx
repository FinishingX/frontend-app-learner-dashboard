import React from 'react';

import { useIntl } from '@edx/frontend-platform/i18n';

import { reduxHooks } from 'hooks';
import {
  CourseFilterControls,
} from 'containers/CourseFilterControls';
import CourseListSlot from 'plugin-slots/CourseListSlot';
import NoCoursesViewSlot from 'plugin-slots/NoCoursesViewSlot';

import CourseSearch from './CourseSearch';
import { useCourseListData } from './hooks';

import messages from './messages';

import './index.scss';

/**
 * Renders the list of CourseCards, as well as the controls (CourseFilterControls) for modifying the list.
 * Also houses the NoCoursesView to display if the user hasn't enrolled in any courses.
 * @returns List of courses as CourseCards or empty state
*/
export const CoursesPanel = () => {
  const { formatMessage } = useIntl();
  const hasCourses = reduxHooks.useHasCourses();
  const courseListData = useCourseListData();
  const { searchText, setSearchText } = courseListData.searchOptions;
  const showSearch = hasCourses && courseListData.searchOptions.showSearch;
  const hasNoSearchResults = showSearch && !!searchText.trim() && courseListData.numPages === 0;
  return (
    <div className="course-list-container">
      <div className={`course-list-heading-container${showSearch ? ' with-course-search' : ''}`}>
        <h2 className="course-list-title">{formatMessage(messages.myCourses)}</h2>
        {showSearch && <CourseSearch {...{ searchText, setSearchText }} />}
        <div className="course-filter-controls-container">
          <CourseFilterControls {...courseListData.filterOptions} />
        </div>
      </div>
      {hasCourses ? <CourseListSlot courseListData={courseListData} /> : <NoCoursesViewSlot />}
      {showSearch && (
        <div role="status">
          {hasNoSearchResults && (
            <p className="course-search-no-results">{formatMessage(messages.noSearchResults)}</p>
          )}
        </div>
      )}
    </div>
  );
};

CoursesPanel.propTypes = {};

export default CoursesPanel;
