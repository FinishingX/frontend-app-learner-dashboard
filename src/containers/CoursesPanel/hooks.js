import React from 'react';

import { getConfig } from '@edx/frontend-platform';

import { ListPageSize, SortKeys } from 'data/constants/app';
import { reduxHooks } from 'hooks';
import { StrictDict } from 'utils';

import * as module from './hooks';

export const state = StrictDict({
  sortBy: (val) => React.useState(val), // eslint-disable-line
});

/**
 * Course search is off unless the MFE config sets ENABLE_COURSE_SEARCH. The config is served per domain,
 * so it can be turned on for a single tenant through MFE_CONFIG in its eox-tenant TenantConfig.
 */
export const isCourseSearchEnabled = () => String(getConfig().ENABLE_COURSE_SEARCH).toLowerCase() === 'true';

/**
 * Filters are fetched from the store and used to generate a list of "visible" courses.
 * Other values returned and used for the layout of the CoursesPanel component are:
 * the current page number, the sorting method, and whether or not to enable filters and pagination.
 *
 * @returns data for the CoursesPanel component
 */
export const useCourseListData = () => {
  const filters = reduxHooks.useFilters();
  const removeFilter = reduxHooks.useRemoveFilter();
  const searchText = reduxHooks.useSearchText();
  const setSearchText = reduxHooks.useSetSearchText();
  const pageNumber = reduxHooks.usePageNumber();
  const setPageNumber = reduxHooks.useSetPageNumber();

  const [sortBy, setSortBy] = module.state.sortBy(SortKeys.enrolled);

  const querySearch = new URLSearchParams(window.location.search);
  const disablePagination = querySearch.get('disable_pagination');

  const { numPages, visibleList } = reduxHooks.useCurrentCourseList({
    sortBy,
    filters,
    searchText,
    pageSize: Number(disablePagination) === 1 ? 0 : ListPageSize,
  });

  const handleRemoveFilter = (filter) => () => removeFilter(filter);

  return {
    pageNumber,
    numPages,
    setPageNumber,
    visibleList,
    filterOptions: {
      sortBy,
      setSortBy,
      filters,
      handleRemoveFilter,
    },
    showFilters: filters.length > 0,
    searchOptions: {
      showSearch: module.isCourseSearchEnabled(),
      searchText,
      setSearchText,
    },
  };
};

export default useCourseListData;
