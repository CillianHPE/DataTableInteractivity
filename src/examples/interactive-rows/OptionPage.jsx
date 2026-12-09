import { useState } from 'react';
import {
  Box,
  Data,
  DataFilter,
  DataFilters,
  DataSearch,
  DataSummary,
  DataTable,
  Page,
  PageContent,
  PageHeader,
  Pagination,
  Text,
  ToggleGroup,
  Toolbar,
} from 'grommet';
import { dataProperties, volumeSets } from './data.js';
import { buildColumns, current, getRowClick } from './variants.jsx';
import { useRowFeedback } from './useRowFeedback.jsx';

const OptionPage = ({ option }) => {
  const [version, setVersion] = useState('option');
  const { actions, feedback } = useRowFeedback();
  const variant = version === 'option' ? option : current;
  const rowClick = getRowClick(variant.key, actions);

  return (
    <Page kind="wide" flex={false}>
      <PageContent>
        <Box pad={{ vertical: 'medium' }} gap="medium">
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
          {/* Follows the HPE Design System data table with filtering pattern. */}
          <Box
            background="background-front"
            round="medium"
            overflow="hidden"
            pad="medium"
          >
            <Data data={volumeSets} properties={dataProperties}>
              <Toolbar>
                <DataSearch placeholder="Search volume sets" />
                <DataFilters layer>
                  <DataFilter property="status" />
                  <DataFilter property="pool" />
                  <DataFilter property="raid" />
                </DataFilters>
              </Toolbar>
              <DataSummary />
              <DataTable
                aria-label="Volume sets"
                columns={buildColumns(variant.key, actions, { extended: true })}
                primaryKey="name"
                sortable
                pin
                onClickRow={rowClick ? ({ datum }) => rowClick(datum) : undefined}
              />
              <Box pad={{ top: 'xsmall' }} border={{ side: 'top' }}>
                <Pagination step={10} summary stepOptions={[10, 20]} />
              </Box>
            </Data>
          </Box>
        </Box>
      </PageContent>
      {feedback}
    </Page>
  );
};

export default OptionPage;
