import { Anchor, Box, Text } from 'grommet';
import {
  Right,
  StatusCritical,
  StatusGood,
  StatusWarning,
} from '@hpe-design/icons-grommet';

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

export const current = {
  key: 'today',
  title: 'Clickable rows today',
  summary: 'Bold first column. The whole row is clickable.',
  clicks: ['Row: opens the detail page'],
};

export const readOnly = {
  key: 'readOnly',
  title: 'Read-only table',
  clicks: ['Nothing is clickable'],
};

export const options = [
  {
    key: 'anchor',
    path: '/interactive-rows/anchor',
    title: 'Anchor in the first column',
    navLabel: 'Anchor',
    navDescription: 'Name is a link, row is static',
    summary:
      'The name is a real link, so people can see where to click before they hover.',
    tradeOff: 'The click target is the name, not the whole row.',
    clicks: ['Name: opens the detail page', 'Row: nothing'],
  },
  {
    key: 'anchorDrawer',
    path: '/interactive-rows/anchor-and-row-click',
    title: 'Anchor plus row click',
    navLabel: 'Anchor and row click',
    navDescription: 'Name link and row drawer',
    summary:
      'The name is a real link for the detail page, and the row opens a summary drawer.',
    tradeOff:
      'The row click still has no cue until you hover, and each row has 2 click targets.',
    clicks: ['Name: opens the detail page', 'Row: opens a side drawer'],
  },
  {
    key: 'control',
    path: '/interactive-rows/trailing-arrow',
    title: 'Trailing arrow, row click',
    navLabel: 'Trailing arrow',
    navDescription: 'Arrow marks clickable rows',
    summary:
      'An arrow at the end of each row shows that the row opens something.',
    tradeOff:
      'It adds a column, and the arrow is a hint, not a control of its own.',
    clicks: ['Row: opens the detail page'],
  },
  {
    key: 'anchorStyled',
    path: '/interactive-rows/anchor-styled',
    title: 'Anchor-styled first column, row click',
    navLabel: 'Anchor-styled name',
    navDescription: 'Link style, clickable row',
    summary: 'The name is styled as a link and the whole row is clickable.',
    tradeOff:
      'The name looks like a link but is not one, so link behaviour such as opening in a new tab does not work.',
    clicks: ['Row: opens the detail page'],
  },
];

export const getRowClick = (key, { onNavigate, onDrawer }) =>
  ({
    today: onNavigate,
    anchorStyled: onNavigate,
    control: onNavigate,
    anchorDrawer: onDrawer,
  })[key];

export const buildColumns = (key, { onNavigate }, { extended = false } = {}) => {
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
  if (extended) {
    columns.push(
      { property: 'raid', header: 'RAID level' },
      {
        property: 'capacity',
        header: 'Capacity',
        units: 'GiB',
        align: 'end',
      },
    );
  }
  if (key === 'control') {
    columns.push({
      property: 'open',
      header: <Text a11yTitle="Opens detail page" />,
      align: 'end',
      sortable: false,
      render: () => (
        // Pad keeps the icon on the text line in top-aligned rows.
        <Box pad={{ vertical: '4xsmall' }} align="end">
          <Right aria-hidden="true" />
        </Box>
      ),
    });
  }
  return columns;
};
