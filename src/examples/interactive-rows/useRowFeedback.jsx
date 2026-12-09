import { useState } from 'react';
import {
  Box,
  Button,
  Heading,
  Layer,
  NameValueList,
  NameValuePair,
  Notification,
  Text,
} from 'grommet';
import { Close } from '@hpe-design/icons-grommet';

// Shows what a click would do in a product: a toast for navigation to a
// detail page, or a side drawer with a summary of the row.
export const useRowFeedback = () => {
  const [navigated, setNavigated] = useState();
  const [drawer, setDrawer] = useState();

  const feedback = (
    <>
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
    </>
  );

  return { actions: { onNavigate: setNavigated, onDrawer: setDrawer }, feedback };
};
