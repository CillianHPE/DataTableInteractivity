import { useContext, useState } from 'react';
import {
  Anchor,
  Box,
  CheckBox,
  DataTable,
  Grid,
  Heading,
  Page,
  PageContent,
  Paragraph,
  ResponsiveContext,
  Text,
} from 'grommet';
import { volumeSets } from './data.js';
import {
  buildColumns,
  current,
  getRowClick,
  options,
  readOnly,
} from './variants.jsx';
import { useRowFeedback } from './useRowFeedback.jsx';
import { containerProps, useContained } from '../../shell/ContainedContext.js';

const ISSUE_URL = 'https://github.com/grommet/hpe-design-system/issues/6770';
const sample = volumeSets.slice(0, 6);

const concerns = [
  'The styling does not make it clear that rows lead to a detail page.',
  'Read-only tables and tables with clickable rows are hard to tell apart.',
];

const TableCard = ({ variant, label, hideLabels, actions }) => {
  const rowClick = getRowClick(variant.key, actions);
  const contained = useContained();
  return (
    <Box gap="medium" {...containerProps(contained)}>
      <Box gap="xsmall">
        <Heading level={3} size="small" margin="none">
          {hideLabels ? label : variant.title}
        </Heading>
        {!hideLabels && (
          <Box>
            <Text weight={500} color="text-strong">
              What a click does
            </Text>
            {variant.clicks.map((click) => (
              <Text key={click}>{click}</Text>
            ))}
          </Box>
        )}
      </Box>
      <DataTable
        aria-label={hideLabels ? label : variant.title}
        columns={buildColumns(variant.key, actions)}
        data={sample}
        primaryKey="name"
        onClickRow={rowClick ? ({ datum }) => rowClick(datum) : undefined}
      />
    </Box>
  );
};

const OverviewPage = () => {
  const size = useContext(ResponsiveContext);
  const [hideLabels, setHideLabels] = useState(false);
  const { actions, feedback } = useRowFeedback();
  const columns = {
    count: ['xsmall', 'small', 'medium'].includes(size) ? 1 : 2,
    size: 'auto',
  };

  return (
    <Page kind="wide" flex={false}>
      <PageContent>
        <Box pad={{ vertical: 'xlarge' }} gap="large">
          <Box gap="small">
            <Heading level={1} margin="none">
              Do interactive DataTable rows look clickable?
            </Heading>
            <Paragraph margin="none" fill>
              We are checking whether clickable rows need a stronger visual
              cue. This page shows how they behave today and the concerns
              raised. Each option to test has its own page.
            </Paragraph>
            <Anchor
              href={ISSUE_URL}
              label="GitHub issue 6770"
              target="_blank"
              rel="noopener noreferrer"
              alignSelf="start"
            />
          </Box>

          <Box as="section" gap="medium">
            <Box gap="3xsmall">
              <Heading level={2} margin="none">
                Current behaviour
              </Heading>
              <Paragraph margin="none" fill>
                Compare these 2 tables before you hover. One has clickable
                rows and one is read-only. Nothing changes until you hover.
                The bold first column is the DataTable default and is not
                meant to signal interactivity.
              </Paragraph>
            </Box>
            <CheckBox
              toggle
              label="Hide labels"
              checked={hideLabels}
              onChange={(event) => setHideLabels(event.target.checked)}
            />
            <Grid columns={columns} gap="medium">
              <TableCard
                variant={current}
                label="Table 1"
                hideLabels={hideLabels}
                actions={actions}
              />
              <TableCard
                variant={readOnly}
                label="Table 2"
                hideLabels={hideLabels}
                actions={actions}
              />
            </Grid>
          </Box>

          <Box as="section" gap="small">
            <Box gap="3xsmall">
              <Heading level={2} margin="none">
                Concerns raised
              </Heading>
              <Paragraph margin="none" fill>
                Teams told us the following. Neither concern has been
                validated with users yet.
              </Paragraph>
            </Box>
            <Box as="ul" margin="none" pad={{ left: 'medium' }} gap="3xsmall">
              {concerns.map((concern) => (
                <Text as="li" key={concern}>
                  {concern}
                </Text>
              ))}
            </Box>
          </Box>

          <Box as="section" gap="medium">
            <Box gap="3xsmall">
              <Heading level={2} margin="none">
                Options to test
              </Heading>
              <Paragraph margin="none" fill>
                Each option adds a cue you can see before hovering. Open one
                to switch between the current table and the option. None is
                recommended yet. That depends on feedback.
              </Paragraph>
            </Box>
            <Grid columns={columns} gap="medium">
              {options.map((option) => (
                <Box
                  key={option.key}
                  background="background-back"
                  round="medium"
                  pad="medium"
                  gap="xsmall"
                >
                  <Heading level={3} size="small" margin="none">
                    <Anchor href={`#${option.path}`} label={option.title} />
                  </Heading>
                  <Box>
                    <Text weight={500} color="text-strong">
                      Approach
                    </Text>
                    <Text>{option.summary}</Text>
                  </Box>
                  <Box>
                    <Text weight={500} color="text-strong">
                      Trade-off
                    </Text>
                    <Text>{option.tradeOff}</Text>
                  </Box>
                </Box>
              ))}
            </Grid>
          </Box>
        </Box>
      </PageContent>
      {feedback}
    </Page>
  );
};

export default OverviewPage;
