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

const tags = {
  problem: { label: 'Problem', background: 'validation-warning' },
  recommended: { label: 'Recommended', background: 'validation-ok' },
  alternative: { label: 'Alternative', background: 'background-contrast' },
  notRecommended: {
    label: 'Not recommended',
    background: 'validation-critical',
  },
};

const options = [
  {
    key: 'today',
    section: 'problem',
    title: 'Clickable rows today',
    tag: tags.problem,
    notes: [
      {
        label: 'Problem',
        text: 'Nothing shows the rows are clickable until you hover. The bold first column is the DataTable default and is not meant to signal interactivity.',
      },
    ],
    clicks: ['Row: opens the detail page'],
  },
  {
    key: 'readOnly',
    section: 'problem',
    title: 'Read-only table',
    notes: [
      {
        label: 'Problem',
        text: 'At rest this looks the same as the clickable table beside it, so people cannot tell the 2 apart.',
      },
    ],
    clicks: ['Nothing is clickable'],
  },
  {
    key: 'anchor',
    section: 'solution',
    title: 'Anchor in the first column',
    tag: tags.recommended,
    notes: [
      {
        label: 'Solution',
        text: 'The name is a real link, so people can see where to click before they hover.',
      },
      {
        label: 'Trade-off',
        text: 'The click target is the name, not the whole row.',
      },
    ],
    clicks: ['Name: opens the detail page', 'Row: nothing'],
  },
  {
    key: 'anchorDrawer',
    section: 'solution',
    title: 'Anchor plus row click',
    tag: tags.alternative,
    notes: [
      {
        label: 'Solution',
        text: 'The name is a real link for the detail page, and the row opens a summary drawer.',
      },
      {
        label: 'Trade-off',
        text: 'The row click still has no cue until you hover, and each row has 2 click targets.',
      },
    ],
    clicks: ['Name: opens the detail page', 'Row: opens a side drawer'],
  },
  {
    key: 'control',
    section: 'solution',
    title: 'Trailing arrow, row click',
    tag: tags.alternative,
    notes: [
      {
        label: 'Solution',
        text: 'An arrow at the end of each row shows that the row opens something.',
      },
      {
        label: 'Trade-off',
        text: 'It adds a column, and the arrow is a hint, not a control of its own.',
      },
    ],
    clicks: ['Row: opens the detail page'],
  },
  {
    key: 'anchorStyled',
    section: 'solution',
    title: 'Anchor-styled first column, row click',
    tag: tags.notRecommended,
    notes: [
      {
        label: 'Solution',
        text: 'The name is styled as a link and the whole row is clickable.',
      },
      {
        label: 'Trade-off',
        text: 'The name looks like a link but is not one, so link behaviour such as opening in a new tab does not work.',
      },
    ],
    clicks: ['Row: opens the detail page'],
  },
];

const sections = [
  {
    key: 'problem',
    title: 'The problem',
    description:
      'Compare these 2 tables before you hover. One has clickable rows and one is read-only.',
  },
  {
    key: 'solution',
    title: 'Possible solutions',
    description:
      'Each option adds a cue you can see before hovering. The recommendation is a draft and has not been tested with users yet.',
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
  const { key, title, tag, notes, clicks } = option;
  const rowClick = {
    today: onNavigate,
    anchorStyled: onNavigate,
    control: onNavigate,
    anchorDrawer: onDrawer,
  }[key];

  return (
    <Box background="background-front" round="medium" pad="medium" gap="medium">
      <Box gap="small">
        <Box direction="row" gap="small" align="center" justify="between" wrap>
          <Heading level={testMode ? 2 : 3} size="small" margin="none">
            {testMode ? `Table ${index + 1}` : title}
          </Heading>
          {!testMode && tag && (
            <Chip background={tag.background}>{tag.label}</Chip>
          )}
        </Box>
        {!testMode && (
          <Box gap="xsmall">
            {notes.map((note) => (
              <Box key={note.label}>
                <Text weight={500} color="text-strong">
                  {note.label}
                </Text>
                <Text>{note.text}</Text>
              </Box>
            ))}
            <Box>
              <Text weight={500} color="text-strong">
                What a click does
              </Text>
              {clicks.map((click) => (
                <Text key={click}>{click}</Text>
              ))}
            </Box>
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
  const columns = { count: singleColumn ? 1 : 2, size: 'auto' };
  const renderCard = (option) => (
    <OptionCard
      key={option.key}
      option={option}
      index={options.indexOf(option)}
      testMode={testMode}
      onNavigate={setNavigated}
      onDrawer={setDrawer}
    />
  );

  return (
    <Page kind="wide" flex={false}>
      <PageContent>
        <Box pad={{ vertical: 'large' }} gap="large">
        <Box gap="small">
          <Heading level={1} margin="none">
            Do interactive DataTable rows look clickable?
          </Heading>
          <Paragraph margin="none" fill>
            The problem, then 4 possible solutions, all on the same table.
            Look first, then hover, click and tab through each one. Every
            table uses the HPE theme without overrides.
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
        {testMode ? (
          <Grid columns={columns} gap="medium">
            {options.map(renderCard)}
          </Grid>
        ) : (
          sections.map((section) => (
            <Box key={section.key} as="section" gap="medium">
              <Box gap="3xsmall">
                <Heading level={2} margin="none">
                  {section.title}
                </Heading>
                <Paragraph margin="none" fill>
                  {section.description}
                </Paragraph>
              </Box>
              <Grid columns={columns} gap="medium">
                {options
                  .filter((option) => option.section === section.key)
                  .map(renderCard)}
              </Grid>
            </Box>
          ))
        )}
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
