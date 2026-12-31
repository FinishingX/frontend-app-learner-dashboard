import { fireEvent, render, screen } from '@testing-library/react';
import { IntlProvider } from '@edx/frontend-platform/i18n';
import { FilterKeys } from 'data/constants/app';
import { reduxHooks } from 'hooks';

import messagesNoCourses from 'containers/CoursesPanel/NoCoursesView/messages';
import { useCourseListData } from './hooks';
import CoursesPanel from '.';
import messages from './messages';

const courseSearchUrl = '/course-search-url';

jest.mock('hooks', () => ({
  reduxHooks: {
    useHasCourses: jest.fn(),
    usePlatformSettingsData: jest.fn(() => ({
      courseSearchUrl,
    })),
  },
}));

jest.mock('./hooks', () => ({
  useCourseListData: jest.fn(),
}));

jest.mock('containers/CourseCard', () => jest.fn(() => <div>CourseCard</div>));
jest.mock('containers/CourseFilterControls', () => ({
  ActiveCourseFilters: jest.fn(() => <div>ActiveCourseFilters</div>),
  CourseFilterControls: jest.fn(() => <div>CourseFilterControls</div>),
}));

jest.mock('@openedx/frontend-plugin-framework', () => ({
  PluginSlot: 'PluginSlot',
}));

const filters = Object.values(FilterKeys);

reduxHooks.useHasCourses.mockReturnValue(true);

describe('CoursesPanel', () => {
  const defaultCourseListData = {
    filterOptions: { filters, handleRemoveFilter: jest.fn() },
    numPages: 1,
    setPageNumber: jest.fn().mockName('setPageNumber'),
    showFilters: false,
    visibleList: [],
    searchOptions: { showSearch: false, searchText: '', setSearchText: jest.fn() },
  };

  const createWrapper = (courseListData) => {
    useCourseListData.mockReturnValue({
      ...defaultCourseListData,
      ...courseListData,
    });
    return render(<IntlProvider locale="en"><CoursesPanel /></IntlProvider>);
  };

  describe('no courses', () => {
    it('should render no courses view slot', () => {
      reduxHooks.useHasCourses.mockReturnValue(false);
      createWrapper();
      const imgNoCourses = screen.getByRole('img', { name: messagesNoCourses.bannerAlt.defaultMessage });
      expect(imgNoCourses).toBeInTheDocument();
      const courseCard = screen.queryByText('CourseCard');
      expect(courseCard).toBeNull();
    });
  });
  describe('with courses', () => {
    it('should render courselist', () => {
      const visibleList = [{ cardId: 'foo' }, { cardId: 'bar' }, { cardId: 'baz' }];
      reduxHooks.useHasCourses.mockReturnValue(true);
      createWrapper({ visibleList });
      const courseCards = screen.getAllByText('CourseCard');
      expect(courseCards.length).toEqual(visibleList.length);
    });
    it('displays course filter controls', () => {
      reduxHooks.useHasCourses.mockReturnValue(true);
      createWrapper();
      expect(screen.getByText('CourseFilterControls')).toBeInTheDocument();
    });

    it('displays course list slot when courses exist', () => {
      reduxHooks.useHasCourses.mockReturnValue(true);
      const visibleList = [{ cardId: 'foo' }, { cardId: 'bar' }, { cardId: 'baz' }];
      createWrapper({ visibleList });
      const heading = screen.getByText(messages.myCourses.defaultMessage);
      expect(heading).toBeInTheDocument();
    });
  });
  describe('course search', () => {
    const setSearchText = jest.fn();
    const searchOptions = { showSearch: true, searchText: '', setSearchText };
    const noResults = messages.noSearchResults.defaultMessage;
    beforeEach(() => {
      reduxHooks.useHasCourses.mockReturnValue(true);
    });
    it('is not rendered when it is not enabled for the tenant', () => {
      createWrapper({ numPages: 0 });
      expect(screen.queryByRole('searchbox')).toBeNull();
      expect(screen.queryByRole('status')).toBeNull();
    });
    it('is not rendered when the learner has no courses', () => {
      reduxHooks.useHasCourses.mockReturnValue(false);
      createWrapper({ searchOptions });
      expect(screen.queryByRole('searchbox')).toBeNull();
    });
    it('passes the typed text on', () => {
      createWrapper({ searchOptions });
      const input = screen.getByRole('searchbox', { name: messages.searchLabel.defaultMessage });
      fireEvent.change(input, { target: { value: 'fire' } });
      expect(setSearchText).toHaveBeenCalledWith('fire');
      expect(screen.queryByText(noResults)).toBeNull();
    });
    it('shows a message only when a search matches no course', () => {
      createWrapper({ searchOptions: { ...searchOptions, searchText: 'xyz' }, numPages: 0 });
      expect(screen.getByText(noResults)).toBeInTheDocument();
    });
    it('does not show the message when only the filters match no course', () => {
      createWrapper({ searchOptions: { ...searchOptions, searchText: ' ' }, numPages: 0 });
      expect(screen.queryByText(noResults)).toBeNull();
    });
  });
});
