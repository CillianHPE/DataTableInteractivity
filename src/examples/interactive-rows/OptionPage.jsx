import { useContext, useState } from 'react';
import {
  Box,
  Button,
  Data,
  DataContext,
  DataFilter,
  DataFilters,
  DataSearch,
  DataSummary,
  DataTable,
  Heading,
  Page,
  PageContent,
  PageHeader,
  Pagination,
  Paragraph,
  Text,
  ToggleGroup,
  Toolbar,
} from 'grommet';
import { Search } from '@hpe-design/icons-grommet';
import { dataProperties, volumeSets } from './data.js';
import { buildColumns, current, getRowClick } from './variants.jsx';
import { useRowFeedback } from './useRowFeedback.jsx';
import { containerProps, useContained } from '../../shell/ContainedContext.js';

const searchId = 'volume-sets-search';

// Shown when search or filters match no volume sets.
const NoResults = () => {
  const { clearFilters, onView, view } = useContext(DataContext);

  // clearFilters leaves the search term, so reset the view as well.
  const clear = () => {
    // An empty string, not a deleted key, so the search input is emptied too.
    const nextView = { ...view, search: '' };
    ['properties', 'page', 'name', 'view'].forEach((key) => {
      delete nextView[key];
    });
    clearFilters();
    onView(nextView);
    // The button unmounts once results return, so move focus first.
    document.getElementById(searchId)?.focus();
  };

  return (
    <Box pad={{ vertical: 'xlarge' }} align="center" gap="small">
      <Search size="large" aria-hidden="true" />
      <Box align="center" gap="3xsmall">
        <Heading level={2} size="small" margin="none">
          No volume sets found
        </Heading>
        <Paragraph margin="none" textAlign="center">
          No volume sets match your search or filters. Try different criteria
          or clear them to see all volume sets.
        </Paragraph>
      </Box>
      <Button label="Clear search and filters" onClick={clear} />
    </Box>
  );
};

const Results = ({ children }) => {
  const { filteredTotal, total } = useContext(DataContext);
  // A dataset that is empty before filtering is not a filter miss.
  if (filteredTotal === 0 && total > 0) return <NoResults />;
  return children;
};

const OptionPage = ({ option }) => {
  const [version, setVersion] = useState('option');
  const { actions, feedback } = useRowFeedback();
  const contained = useContained();
  const variant = version === 'option' ? option : current;
  const rowClick = getRowClick(variant.key, actions);

  return (
    <Page kind="wide" flex={false}>
      <PageContent>
        <Box pad={{ top: 'medium', bottom: 'xlarge' }} gap="medium">
          <Box
            background="background-contrast"
            round="small"
            pad="small"
            direction="row"
            align="center"
            justify="between"
            gap="medium"
            wrap
          >
            <Box flex>
              <Text size="small" color="text-weak">
                Option to test: {option.title}
              </Text>
              <Text>{variant.clicks.join('. ')}</Text>
            </Box>
            <ToggleGroup
              a11yTitle="Version shown"
              options={[
                { label: 'Current', value: 'current' },
                { label: 'Option', value: 'option' },
              ]}
              value={version}
              onToggle={(event) => event.value && setVersion(event.value)}
            />
          </Box>
          <PageHeader
            title="Volume sets"
            subtitle="Groups of volumes that are managed and protected together."
            pad="none"
          />
          {/* Follows the HPE Design System Devices data collection example. */}
          <Box overflow="hidden" {...containerProps(contained)}>
            <Data
              data={volumeSets}
              properties={dataProperties}
              defaultView={{ step: 10 }}
              gap="small"
            >
              <Toolbar>
                <DataSearch
                  id={searchId}
                  placeholder="Search volume sets"
                  responsive
                />
                <DataFilters layer>
                  {Object.keys(dataProperties)
                    .filter(
                      (property) => dataProperties[property].filter !== false,
                    )
                    .map((property) => (
                      <DataFilter key={property} property={property} />
                    ))}
                </DataFilters>
              </Toolbar>
              <DataSummary />
              <Results>
                <Box overflow="auto">
                  <DataTable
                    aria-label="Volume sets"
                    columns={buildColumns(variant.key, actions, {
                      extended: true,
                    })}
                    primaryKey="name"
                    sortable
                    pin
                    verticalAlign={{ body: 'top' }}
                    onClickRow={
                      rowClick ? ({ datum }) => rowClick(datum) : undefined
                    }
                  />
                </Box>
                <Box pad={{ top: 'xsmall' }} border={{ side: 'top' }}>
                  <Pagination stepOptions={[10, 20, 50]} />
                </Box>
              </Results>
            </Data>
          </Box>
        </Box>
      </PageContent>
      {feedback}
    </Page>
  );
};

export default OptionPage;
