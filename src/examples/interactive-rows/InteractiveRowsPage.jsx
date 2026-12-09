import { useContext, useState } from 'react';
import {
  Anchor,
  Box,
  Button,
  CheckBox,
  DataTable,
  Grid,
  Heading,
  Layer,
  NameValueList,
  NameValuePair,
  Notification,
  Page,
  PageContent,
  Paragraph,
  ResponsiveContext,
  Text,
} from 'grommet';
import { Close, FormNext } from 'grommet-icons';
import {
  StatusCritical,
  StatusGood,
  StatusWarning,
} from '@hpe-design/icons-grommet';
import { volumeSets } from './data.js';

const ISSUE_URL = 'https://github.com/grommet/hpe-design-system/issues/6770';

const statusIcons = {
  Critical: <StatusCritical aria-hidden="true" color="icon-critical" />,
  Warning: <StatusWarning aria-hidden="true" color="icon-warning" />,
  OK: <StatusGood aria-hidden="true" color="icon-ok" />,
};

// Follows the HPE Design System status indicator pattern.
const StatusIndicator = ({ status }) => (
  <Box direction="row" align="center" gap="3xsmall">
    {statusIcons[status]}
    <Text>{status}</Text>
  </Box>
);

const options = [
  {
    key: 'today',
    title: 'Bold first column, row click',
    source: 'Current guideline',
    cueAtRest: false,
    clicks: ['Row: opens the detail page'],
  },
  {
    key: 'anchor',
    title: 'Anchor in the first column',
    source: 'Proposed in the original question',
    cueAtRest: true,
    clicks: ['Name: opens the detail page', 'Row: nothing'],
  },
  {
    key: 'anchorDrawer',
    title: 'Anchor plus row click',
    source: 'In use in some products',
    cueAtRest: true,
    clicks: ['Name: opens the detail page', 'Row: opens a side drawer'],
  },
  {
    key: 'anchorStyled',
    title: 'Anchor-styled first column, row click',
    source: 'Explored on the issue',
    cueAtRest: true,
    clicks: ['Row: opens the detail page'],
  },
  {
    key: 'control',
    title: 'Trailing arrow, row click',
    source: 'Seen in other products',
    cueAtRest: true,
    clicks: ['Row: opens the detail page'],
  },
  {
    key: 'readOnly',
    title: 'Read-only table',
    source: 'For comparison',
    cueAtRest: null,
    clicks: ['Nothing is clickable'],
  },
];

const buildColumns = (key, onNavigate) => {
  const name = { property: 'name', header: 'Name', primary: true };
  if (key === 'anchor' || key === 'anchorDrawer') {
    name.render = (datum) => (
      <Anchor
        href="#"
        label={datum.name}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          onNavigate(datum);
        }}
      />
    );
  }
  if (key === 'anchorStyled') {
    name.render = (datum) => <Anchor as="span" label={datum.name} />;
  }
  const columns = [
    name,
    {
      property: 'status',
      header: 'Status',
      render: (datum) => <StatusIndicator status={datum.status} />,
    },
    { property: 'volumes', header: 'Volumes', align: 'end' },
    { property: 'pool', header: 'Pool' },
  ];
  if (key === 'control') {
    columns.push({
      property: 'open',
      header: <Text a11yTitle="Opens detail page" />,
      align: 'end',
      render: () => <FormNext aria-hidden="true" />,
    });
  }
  return columns;
};

const Chip = ({ background, children }) => (
  <Box
    background={background}
    pad={{ horizontal: 'xsmall', vertical: '3xsmall' }}
    round="xsmall"
    flex={false}
  >
    <Text weight={500} color="text-strong" size="small">
      {children}
    </Text>
  </Box>
);

const OptionCard = ({ option, index, testMode, onNavigate, onDrawer }) => {
  const { key, title, source, cueAtRest, clicks } = option;
  const rowClick = {
    today: onNavigate,
    anchorStyled: onNavigate,
    control: onNavigate,
    anchorDrawer: onDrawer,
  }[key];

  return (
    <Box background="background-front" round="medium" pad="medium" gap="medium">
      <Box gap="xsmall">
        <Box direction="row" gap="small" align="center" justify="between" wrap>
          <Heading level={2} size="small" margin="none">
            {testMode ? `Table ${index + 1}` : title}
          </Heading>
          {!testMode && cueAtRest !== null && (
            <Chip
              background={cueAtRest ? 'validation-ok' : 'validation-warning'}
            >
              {cueAtRest ? 'Cue at rest' : 'No cue at rest'}
            </Chip>
          )}
        </Box>
        {!testMode && (
          <Box>
            <Text color="text-weak">{source}</Text>
            {clicks.map((click) => (
              <Text key={click}>{click}</Text>
            ))}
          </Box>
        )}
      </Box>
      <DataTable
        aria-label={testMode ? `Table ${index + 1}` : title}
        columns={buildColumns(key, onNavigate)}
        data={volumeSets}
        primaryKey="name"
        onClickRow={rowClick ? ({ datum }) => rowClick(datum) : undefined}
      />
    </Box>
  );
};

const InteractiveRowsPage = () => {
  const size = useContext(ResponsiveContext);
  const [testMode, setTestMode] = useState(false);
  const [navigated, setNavigated] = useState();
  const [drawer, setDrawer] = useState();
  const singleColumn = ['xsmall', 'small', 'medium'].includes(size);

  return (
    <Page kind="wide" flex={false}>
      <PageContent>
        <Box pad={{ vertical: 'large' }} gap="large">
        <Box gap="small">
          <Heading level={1} margin="none">
            Do interactive DataTable rows look clickable?
          </Heading>
          <Paragraph margin="none" fill>
            The same table, built {options.length} ways. Look first, then hover,
            click and tab through each one. Every table uses the HPE theme
            without overrides.
          </Paragraph>
          <Box direction="row" gap="medium" align="center" wrap>
            <Anchor
              href={ISSUE_URL}
              label="GitHub issue 6770"
              target="_blank"
              rel="noopener noreferrer"
            />
            <CheckBox
              toggle
              label="Test mode: hide labels"
              checked={testMode}
              onChange={(event) => setTestMode(event.target.checked)}
            />
          </Box>
        </Box>
        <Grid columns={{ count: singleColumn ? 1 : 2, size: 'auto' }} gap="medium">
          {options.map((option, index) => (
            <OptionCard
              key={option.key}
              option={option}
              index={index}
              testMode={testMode}
              onNavigate={setNavigated}
              onDrawer={setDrawer}
            />
          ))}
        </Grid>
        </Box>
      </PageContent>
      {navigated && (
        <Notification
          toast
          status="normal"
          title="Detail page opened"
          message={`${navigated.name}. In a product this would navigate away from the table.`}
          onClose={() => setNavigated(undefined)}
        />
      )}
      {drawer && (
        <Layer
          position="right"
          full="vertical"
          onEsc={() => setDrawer(undefined)}
          onClickOutside={() => setDrawer(undefined)}
        >
          <Box pad="medium" gap="medium" width="medium">
            <Box direction="row" justify="between" align="start" gap="small">
              <Box>
                <Text color="text-weak">Summary</Text>
                <Heading level={2} size="small" margin="none">
                  {drawer.name}
                </Heading>
              </Box>
              <Button
                a11yTitle="Close summary"
                icon={<Close />}
                onClick={() => setDrawer(undefined)}
              />
            </Box>
            <NameValueList>
              <NameValuePair name="Status">{drawer.status}</NameValuePair>
              <NameValuePair name="Volumes">{drawer.volumes}</NameValuePair>
              <NameValuePair name="Pool">{drawer.pool}</NameValuePair>
            </NameValueList>
          </Box>
        </Layer>
      )}
    </Page>
  );
};

export default InteractiveRowsPage;
