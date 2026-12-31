import React from 'react';
import PropTypes from 'prop-types';

import { useIntl } from '@edx/frontend-platform/i18n';
import { Form, Icon } from '@openedx/paragon';
import { Search } from '@openedx/paragon/icons';

import messages from './messages';

/**
 * Text field that narrows the course list down by course name, number or id while typing.
 */
export const CourseSearch = ({ searchText, setSearchText }) => {
  const { formatMessage } = useIntl();
  const label = formatMessage(messages.searchLabel);
  return (
    <div className="course-search-container">
      <Form.Control
        type="search"
        value={searchText}
        onChange={({ target: { value } }) => setSearchText(value)}
        placeholder={label}
        aria-label={label}
        leadingElement={<Icon src={Search} />}
      />
    </div>
  );
};

CourseSearch.propTypes = {
  searchText: PropTypes.string.isRequired,
  setSearchText: PropTypes.func.isRequired,
};

export default CourseSearch;
